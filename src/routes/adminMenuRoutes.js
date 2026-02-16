import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import {createMenuItem, getAllMenuItems, updateMenuItem, deleteMenuItem  } from "../controllers/menucontroller.js";
const router = express.Router();

router.use(authMiddleware,adminOnly); // All routes require admin auth
router.get("/menu", getAllMenuItems);
router.post("/create", createMenuItem);
router.put("/update/:id", updateMenuItem);
router.delete("/delete/:id", deleteMenuItem);
export default router;