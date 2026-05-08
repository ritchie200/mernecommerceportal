import express from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct
} from "../controllers/productController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";
import {
  idParamValidation,
  productQueryValidation,
  productUpdateValidation,
  productValidation
} from "../validation/validators.js";

const router = express.Router();

router
  .route("/")
  .get(productQueryValidation, validateRequest, getProducts)
  .post(protect, adminOnly, productValidation, validateRequest, createProduct);

router
  .route("/:id")
  .get(idParamValidation, validateRequest, getProductById)
  .put(protect, adminOnly, idParamValidation, productUpdateValidation, validateRequest, updateProduct)
  .delete(protect, adminOnly, idParamValidation, validateRequest, deleteProduct);

export default router;
