import {
  getMenuItems,
  getMenuCategories,
  getMenuItemById,
} from "../queries/menu.queries.js";
import { pool } from "../config/db.js";
export const getMenu = async (req, res, next) => {
  try {
    const { categoryId } = req.query;
    const menuItems = await getMenuItems(categoryId);
    res.json({ status: "success", data: menuItems });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await getMenuCategories();
    res.json({ status: "success", data: categories });
  } catch (error) {
    next(error);
  }
};
export const getMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const menuItem = await getMenuItemById(id);

    if (!menuItem) {
      return res
        .status(404)
        .json({ status: "error", message: "Menu item not found" });
    }

    res.json({ status: "success", data: menuItem });
  } catch (error) {
    next(error);
  }
};



// Create a menu item
export const createMenuItem = async (req, res) => {
    const { name, description, price, image_url, category_id, is_available } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO menu_items 
            (name, description, price, image_url, category_id, is_available) 
            VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
            [name, description, price, image_url, category_id, is_available]
        );
        res.status(201).json({ status: "success", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
};

// Update menu item
export const updateMenuItem = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, image_url, category_id, is_available } = req.body;
    try {
        const result = await pool.query(
            `UPDATE menu_items 
             SET name=$1, description=$2, price=$3, image_url=$4, category_id=$5, is_available=$6, created_at=NOW()
             WHERE id=$7 RETURNING *`,
            [name, description, price, image_url, category_id, is_available, id]
        );
        res.json({ status: "success", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
};

// Delete menu item
export const deleteMenuItem = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM menu_items WHERE id=$1", [id]);
        res.json({ status: "success", message: "Menu item deleted" });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
};

// Get all menu items
export const getAllMenuItems = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM menu_items ORDER BY created_at DESC");
        res.json({ status: "success", data: result.rows });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
};

