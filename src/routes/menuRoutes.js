import express from "express";
import { getCategories, getMenu, getMenuItem  } from "../controllers/menucontroller.js";



const router = express.Router();
//useroutes without authentication
router.get("/categories", getCategories);
router.get("/", getMenu);
router.get("/:id",  getMenuItem);



export default router;