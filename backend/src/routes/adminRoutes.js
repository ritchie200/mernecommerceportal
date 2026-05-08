import express from "express";
import { getDashboardSummary } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, adminOnly, getDashboardSummary);

export default router;
