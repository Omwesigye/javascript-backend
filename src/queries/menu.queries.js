import { pool } from "../config/db.js";


export const getMenuItems = async (categoryId) => {
  let query = `
    SELECT m.id, m.name, m.description, m.price, m.image_url,
           c.name AS category
    FROM "menu_items" m
    JOIN "categories" c ON m.category_id = c.id
    WHERE m.is_available = true
  `;

  const values = [];

  if (categoryId) {
    query += " AND m.category_id = $1";
    values.push(categoryId);
  }

  const result = await pool.query(query, values);
  return result.rows;
};


export const getMenuItemById = async (id) => {
  const query = `
    SELECT m.id, m.name, m.description, m.price, m.image_url,
           c.name AS category
    FROM "menu_items" m
    JOIN "categories" c ON m.category_id = c.id
    WHERE m.id = $1 AND m.is_available = true
  `;

  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

export const getMenuCategories = async () => {
  const result = await pool.query(
    'SELECT id, name FROM "categories" ORDER BY name'
  );
  return result.rows;
};
