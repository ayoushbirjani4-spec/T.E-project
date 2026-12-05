import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

function toSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const listProducts = asyncHandler(async (req, res) => {
  const { category, search, featured, plantable, minGsm, maxGsm, sort = 'featured' } = req.query;

  const filter = {};
  if (category && category !== 'All') {
    filter.category = category;
  }
  if (featured === 'true') {
    filter.isFeatured = true;
  }
  if (plantable === 'true') {
    filter.isPlantable = true;
  }
  if (minGsm || maxGsm) {
    filter.gsm = {};
    if (minGsm) filter.gsm.$gte = Number(minGsm);
    if (maxGsm) filter.gsm.$lte = Number(maxGsm);
  }
  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { name: regex },
      { shortTagline: regex },
      { description: regex },
      { fiberSource: regex },
      { category: regex },
    ];
  }

  const sortMap = {
    featured: { isFeatured: -1, createdAt: -1 },
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    impact: { wasteDivertedKg: -1 },
    rating: { averageRating: -1 },
    newest: { createdAt: -1 },
  };

  const products = await Product.find(filter).sort(sortMap[sort] || sortMap.featured);
  res.json({ count: products.length, products });
});

export const getProductByIdOrSlug = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const query = mongoose.isValidObjectId(idOrSlug)
    ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug }] }
    : { slug: idOrSlug };

  const product = await Product.findOne(query);
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }
  res.json({ product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (!payload.slug && payload.name) {
    payload.slug = `${toSlug(payload.name)}-${Date.now().toString(36).slice(-4)}`;
  }
  if (!payload.sku) {
    payload.sku = `KHZ-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  const product = await Product.create(payload);
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }
  res.json({ product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }
  res.json({ message: 'Product removed from catalog.' });
});

export const addProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const numericRating = Number(rating);
  if (!numericRating || numericRating < 1 || numericRating > 5) {
    throw new ApiError(400, 'Please provide a rating between 1 and 5.');
  }
  if (!comment || !comment.trim()) {
    throw new ApiError(400, 'Please write a short review comment.');
  }

  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  const alreadyReviewed = product.reviews.some(
    (r) => r.user.toString() === req.user._id.toString()
  );
  if (alreadyReviewed) {
    throw new ApiError(409, 'You have already reviewed this paper product.');
  }

  product.reviews.push({
    user: req.user._id,
    userName: req.user.name,
    rating: numericRating,
    comment: comment.trim(),
  });
  product.recalculateRating();
  await product.save();

  res.status(201).json({ product });
});
