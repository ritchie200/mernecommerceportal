import Order from "../models/Order.js";
import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";

const toCurrency = (value) => Number(value.toFixed(2));

export const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress } = req.body;
  const groupedItems = Array.from(
    orderItems
      .reduce((itemsByProduct, item) => {
        const quantity = itemsByProduct.get(item.product) || 0;
        itemsByProduct.set(item.product, quantity + Number(item.quantity));
        return itemsByProduct;
      }, new Map())
      .entries()
  ).map(([product, quantity]) => ({ product, quantity }));

  const productIds = groupedItems.map((item) => item.product);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map((product) => [product._id.toString(), product]));

  const normalizedItems = groupedItems.map((item) => {
    const product = productMap.get(item.product);

    if (!product) {
      const error = new Error("One or more products are no longer available");
      error.statusCode = 400;
      throw error;
    }

    if (product.countInStock < item.quantity) {
      const error = new Error(`${product.name} does not have enough stock`);
      error.statusCode = 400;
      throw error;
    }

    return {
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: item.quantity
    };
  });

  const itemsPrice = toCurrency(
    normalizedItems.reduce((total, item) => total + item.price * item.quantity, 0)
  );
  const shippingPrice = itemsPrice >= 100 ? 0 : 7.99;
  const taxPrice = toCurrency(itemsPrice * 0.08);
  const totalPrice = toCurrency(itemsPrice + shippingPrice + taxPrice);

  const order = await Order.create({
    user: req.user._id,
    orderItems: normalizedItems,
    shippingAddress,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice
  });

  await Promise.all(
    normalizedItems.map(async (item) => {
      const product = productMap.get(item.product.toString());
      product.countInStock -= item.quantity;
      await product.save();
    })
  );

  res.status(201).json(order);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const getOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find({})
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    const error = new Error("Order not found");
    error.statusCode = 404;
    throw error;
  }

  order.status = req.body.status;
  order.deliveredAt = req.body.status === "Delivered" ? new Date() : order.deliveredAt;
  const updatedOrder = await order.save();

  res.json(updatedOrder);
});
