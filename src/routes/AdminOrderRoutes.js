import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { getAllOrders, getOrderById, updateOrderStatus } from "../controllers/ordercontroller.js";

const router = express.Router();


router.use(authMiddleware,adminOnly); // All routes require admin auth
router.get("/orders", getAllOrders);
router.get("/orders/:id", getOrderById);
router.put("/orders/:id", updateOrderStatus);
export default router;