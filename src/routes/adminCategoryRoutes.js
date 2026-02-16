import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/admincategorycontroller.js";

const router = express.Router();

// Protect ALL admin category routes
router.use(authMiddleware, adminOnly);

router.get("/category", getAllCategories);
router.post("/category/create", createCategory);
router.put("/category/:id", updateCategory);
router.delete("/category/:id", deleteCategory);

export default router;
