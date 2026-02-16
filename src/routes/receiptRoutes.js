
import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getReceiptByQRCode } from "../controllers/receiptcontroller.js";

const router = express.Router();

// Public route: scan QR code
router.get("/qrCode/:orderId", authMiddleware, getReceiptByQRCode);

export default router;
