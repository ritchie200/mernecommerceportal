import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getDashboardSummary = asyncHandler(async (_req, res) => {
  const [users, products, orders, revenueResult, lowStockProducts, recentOrders] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([
      { $match: { status: { $ne: "Cancelled" } } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } }
    ]),
    Product.find({ countInStock: { $lte: 5 } }).sort({ countInStock: 1 }).limit(6),
    Order.find({}).populate("user", "name email").sort({ createdAt: -1 }).limit(6)
  ]);

  res.json({
    metrics: {
      users,
      products,
      orders,
      revenue: revenueResult[0]?.total || 0
    },
    lowStockProducts,
    recentOrders
  });
});
