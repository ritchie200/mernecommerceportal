import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrders,
  updateOrderStatus
} from "../controllers/orderController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";
import { idParamValidation, orderValidation, statusValidation } from "../validation/validators.js";

const router = express.Router();

router.post("/", protect, orderValidation, validateRequest, createOrder);
router.get("/my", protect, getMyOrders);
router.get("/", protect, adminOnly, getOrders);
router.patch("/:id/status", protect, adminOnly, idParamValidation, statusValidation, validateRequest, updateOrderStatus);

export default router;
