import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const FREE_SHIPPING_THRESHOLD = 35;
const FLAT_SHIPPING_FEE = 4.5;
const CREDITS_PER_DOLLAR = 100; // 100 Eco-Credits = $1.00 discount

function generateOrderNumber() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `KHZ-${new Date().getFullYear()}-${rand}`;
}

export const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod = 'Cash on Delivery', ecoCreditsToRedeem = 0 } =
    req.body;

  if (!Array.isArray(items) || items.length === 0) {
    throw new ApiError(400, 'Your cart is empty.');
  }
  if (
    !shippingAddress ||
    !shippingAddress.fullName ||
    !shippingAddress.phone ||
    !shippingAddress.street ||
    !shippingAddress.city
  ) {
    throw new ApiError(400, 'Complete shipping address (name, phone, street, city) is required.');
  }

  const resolvedItems = [];
  let subtotal = 0;
  let totalWasteDivertedKg = 0;

  for (const item of items) {
    const qty = Math.floor(Number(item.quantity));
    if (!qty || qty < 1) {
      throw new ApiError(400, 'Each item must have a quantity of at least 1.');
    }
    const product = await Product.findById(item.productId || item.product);
    if (!product) {
      throw new ApiError(404, `Product ${item.productId || item.product} no longer exists.`);
    }
    if (product.stock < qty) {
      throw new ApiError(
        400,
        `Insufficient stock for "${product.name}". Only ${product.stock} pack(s) left.`
      );
    }

    resolvedItems.push({
      product: product._id,
      name: product.name,
      image: product.image,
      gsm: product.gsm,
      price: product.price,
      quantity: qty,
      wasteDivertedKg: product.wasteDivertedKg,
    });

    subtotal += product.price * qty;
    totalWasteDivertedKg += product.wasteDivertedKg * qty;
  }

  subtotal = Number(subtotal.toFixed(2));
  totalWasteDivertedKg = Number(totalWasteDivertedKg.toFixed(2));
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;

  // Redeem eco-credits safely (max: user balance AND max 30% of subtotal)
  const user = await User.findById(req.user._id);
  const requestedCredits = Math.max(0, Math.floor(Number(ecoCreditsToRedeem) || 0));
  const maxCreditsForOrder = Math.floor(subtotal * 0.3 * CREDITS_PER_DOLLAR);
  const ecoCreditsUsed = Math.min(requestedCredits, user.ecoCredits, maxCreditsForOrder);
  const discountAmount = Number((ecoCreditsUsed / CREDITS_PER_DOLLAR).toFixed(2));
  const totalAmount = Number(Math.max(0, subtotal + shippingFee - discountAmount).toFixed(2));

  // Deduct stock
  for (const line of resolvedItems) {
    await Product.findByIdAndUpdate(line.product, { $inc: { stock: -line.quantity } });
  }

  if (ecoCreditsUsed > 0) {
    user.ecoCredits -= ecoCreditsUsed;
    await user.save();
  }

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: req.user._id,
    items: resolvedItems,
    shippingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === 'Card (Demo)' ? 'Paid' : 'Pending',
    subtotal,
    shippingFee,
    ecoCreditsUsed,
    discountAmount,
    totalAmount,
    totalWasteDivertedKg,
    status: 'Pending',
    statusHistory: [{ status: 'Pending', note: 'Order placed on Khazaano' }],
  });

  res.status(201).json({ order, remainingEcoCredits: user.ecoCredits });
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email organization')
    .sort({ createdAt: -1 });
  res.json({ orders });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const allowed = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  if (!allowed.includes(status)) {
    throw new ApiError(400, `Status must be one of: ${allowed.join(', ')}`);
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  const previousStatus = order.status;
  if (previousStatus === 'Cancelled' && status !== 'Cancelled') {
    throw new ApiError(400, 'Cancelled orders cannot be reopened.');
  }

  // Restore inventory and credits if newly cancelled
  if (status === 'Cancelled' && previousStatus !== 'Cancelled') {
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } });
    }
    if (order.ecoCreditsUsed > 0) {
      await User.findByIdAndUpdate(order.user, { $inc: { ecoCredits: order.ecoCreditsUsed } });
    }
  }

  order.status = status;
  if (status === 'Delivered') {
    order.paymentStatus = 'Paid';
  }
  order.statusHistory.push({
    status,
    note: note || `Status updated to ${status}`,
  });

  await order.save();
  res.json({ order });
});
