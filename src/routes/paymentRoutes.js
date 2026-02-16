import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {payWithCash,payWithMobileMoney} from "../controllers/paymentcontroller.js";

const router = express.Router();

router.post("/cash", authMiddleware, payWithCash);
router.post("/mobile-money",authMiddleware, payWithMobileMoney);

export default router;
