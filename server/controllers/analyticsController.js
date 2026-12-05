import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import WasteClaim from '../models/WasteClaim.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { calculateImpact } from '../utils/impact.js';

export const getPublicImpactSummary = asyncHandler(async (req, res) => {
  const [claimsAgg, ordersAgg, productCount] = await Promise.all([
    WasteClaim.aggregate([
      {
        $group: {
          _id: null,
          reclaimedCollectedKg: {
            $sum: {
              $cond: [
                { $in: ['$status', ['Collected', 'Pulped']] },
                { $ifNull: ['$actualKg', '$estimatedKg'] },
                0,
              ],
            },
          },
          totalPipelineKg: { $sum: '$estimatedKg' },
          totalClaims: { $sum: 1 },
        },
      },
    ]),
    Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      {
        $group: {
          _id: null,
          soldWasteDivertedKg: { $sum: '$totalWasteDivertedKg' },
          totalOrders: { $sum: 1 },
        },
      },
    ]),
    Product.countDocuments(),
  ]);

  const reclaimedKg = claimsAgg[0]?.reclaimedCollectedKg || 0;
  const soldDivertedKg = ordersAgg[0]?.soldWasteDivertedKg || 0;
  const totalWasteKg = Number((reclaimedKg + soldDivertedKg).toFixed(1));
  const impact = calculateImpact(totalWasteKg);

  res.json({
    totalWasteReclaimedKg: totalWasteKg,
    sourceClaimsCount: claimsAgg[0]?.totalClaims || 0,
    ordersFulfilledCount: ordersAgg[0]?.totalOrders || 0,
    catalogProductsCount: productCount,
    ...impact,
  });
});

export const getAdminOverview = asyncHandler(async (req, res) => {
  const [orders, claims, productsCount, usersCount] = await Promise.all([
    Order.find({ status: { $ne: 'Cancelled' } }).select('totalAmount totalWasteDivertedKg status createdAt'),
    WasteClaim.find().select('estimatedKg actualKg status createdAt paperType'),
    Product.countDocuments(),
    User.countDocuments({ role: 'customer' }),
  ]);

  const totalRevenue = Number(
    orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0).toFixed(2)
  );
  const wasteCollectedKg = Number(
    claims
      .filter((c) => c.status === 'Collected' || c.status === 'Pulped')
      .reduce((sum, c) => sum + (c.actualKg ?? c.estimatedKg ?? 0), 0)
      .toFixed(1)
  );
  const pendingClaimsCount = claims.filter(
    (c) => c.status === 'Submitted' || c.status === 'Scheduled'
  ).length;
  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'Pending' || o.status === 'Processing'
  ).length;

  res.json({
    totalRevenue,
    totalOrders: orders.length,
    pendingOrdersCount,
    totalClaims: claims.length,
    pendingClaimsCount,
    wasteCollectedKg,
    productsCount,
    customersCount: usersCount,
    impact: calculateImpact(wasteCollectedKg),
  });
});
