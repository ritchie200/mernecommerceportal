import mongoose from "mongoose";
import { body, param, query } from "express-validator";

const objectId = (value) => mongoose.Types.ObjectId.isValid(value);

export const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required").isLength({ max: 80 }).withMessage("Name is too long"),
  body("email").isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
];

export const loginValidation = [
  body("email").isEmail().withMessage("Enter a valid email").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required")
];

export const idParamValidation = [
  param("id").custom(objectId).withMessage("Invalid id")
];

export const productQueryValidation = [
  query("search").optional({ checkFalsy: true }).trim().isLength({ max: 80 }).withMessage("Search is too long"),
  query("category").optional({ checkFalsy: true }).trim().isLength({ max: 80 }).withMessage("Category is too long"),
  query("minPrice").optional({ checkFalsy: true }).isFloat({ min: 0 }).withMessage("Minimum price must be positive"),
  query("maxPrice").optional({ checkFalsy: true }).isFloat({ min: 0 }).withMessage("Maximum price must be positive"),
  query("sort").optional({ checkFalsy: true }).isIn(["newest", "price-asc", "price-desc", "rating"]).withMessage("Invalid sort option")
];

export const productValidation = [
  body("name").trim().notEmpty().withMessage("Product name is required").isLength({ max: 120 }).withMessage("Product name is too long"),
  body("brand").trim().notEmpty().withMessage("Brand is required").isLength({ max: 80 }).withMessage("Brand is too long"),
  body("category").trim().notEmpty().withMessage("Category is required").isLength({ max: 80 }).withMessage("Category is too long"),
  body("description").trim().notEmpty().withMessage("Description is required").isLength({ max: 1200 }).withMessage("Description is too long"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("countInStock").isInt({ min: 0 }).withMessage("Stock must be zero or more"),
  body("image").trim().isURL().withMessage("Image must be a valid URL"),
  body("featured").optional().isBoolean().withMessage("Featured must be true or false"),
  body("features").optional().isArray().withMessage("Features must be an array"),
  body("features.*").optional().isString().trim().isLength({ max: 140 }).withMessage("Feature text is too long")
];

export const productUpdateValidation = [
  body("name").optional().trim().notEmpty().withMessage("Product name cannot be empty").isLength({ max: 120 }).withMessage("Product name is too long"),
  body("brand").optional().trim().notEmpty().withMessage("Brand cannot be empty").isLength({ max: 80 }).withMessage("Brand is too long"),
  body("category").optional().trim().notEmpty().withMessage("Category cannot be empty").isLength({ max: 80 }).withMessage("Category is too long"),
  body("description").optional().trim().notEmpty().withMessage("Description cannot be empty").isLength({ max: 1200 }).withMessage("Description is too long"),
  body("price").optional().isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("countInStock").optional().isInt({ min: 0 }).withMessage("Stock must be zero or more"),
  body("image").optional().trim().isURL().withMessage("Image must be a valid URL"),
  body("featured").optional().isBoolean().withMessage("Featured must be true or false"),
  body("features").optional().isArray().withMessage("Features must be an array"),
  body("features.*").optional().isString().trim().isLength({ max: 140 }).withMessage("Feature text is too long")
];

export const orderValidation = [
  body("orderItems").isArray({ min: 1 }).withMessage("Order must include at least one item"),
  body("orderItems.*.product").custom(objectId).withMessage("Invalid product id in order"),
  body("orderItems.*.quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1"),
  body("shippingAddress.fullName").trim().notEmpty().withMessage("Full name is required"),
  body("shippingAddress.address").trim().notEmpty().withMessage("Address is required"),
  body("shippingAddress.city").trim().notEmpty().withMessage("City is required"),
  body("shippingAddress.postalCode").trim().notEmpty().withMessage("Postal code is required"),
  body("shippingAddress.country").trim().notEmpty().withMessage("Country is required"),
  body("shippingAddress.phone").trim().notEmpty().withMessage("Phone is required")
];

export const statusValidation = [
  body("status").isIn(["Pending", "Processing", "Shipped", "Delivered", "Cancelled"]).withMessage("Invalid order status")
];
