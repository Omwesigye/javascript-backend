import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

import { createOrder,getMyOrders } from "../controllers/ordercontroller.js";

const router = express.Router();

router.post("/",authMiddleware, createOrder);
router.get("/",authMiddleware, getMyOrders);


export default router;