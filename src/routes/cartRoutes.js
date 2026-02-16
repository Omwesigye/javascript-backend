import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getCart, addToCart, updateCartItem, deleteCartItem } from "../controllers/cartcontroller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getCart);
router.post("/", addToCart);
router.put("/:id", updateCartItem);
router.delete("/:id", deleteCartItem);

export default router;