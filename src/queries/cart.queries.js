import { pool } from "../config/db.js";


export const getCartItems = async (userId) => {
  const { rows } = await pool.query(
    `SELECT ci.id AS cart_item_id, ci.quantity, mi.id AS menu_item_id, mi.name, mi.price, mi.image_url,
            (ci.quantity * mi.price) AS total_price
       FROM cart_items ci
       JOIN menu_items mi ON ci.menu_item_id = mi.id
       WHERE ci.user_id = $1`,
    [userId]
  );
  const totalAmount = rows.reduce((sum, item) => sum + Number(item.total_price), 0);

  return { items: rows, totalAmount };
};

export const addOrUpdateCartItem = async (userId, menuItemId, quantity) => {
  const { rows } = await pool.query(
    `SELECT * FROM cart_items WHERE user_id = $1 AND menu_item_id = $2`,
    [userId, menuItemId]
  );

  if (rows.length > 0) {
    const updated = await pool.query(
      `UPDATE cart_items SET quantity = quantity + $1 WHERE id = $2 RETURNING *`,
      [quantity, rows[0].id]
    );
    return updated.rows[0];
  } else {
    const inserted = await pool.query(
      `INSERT INTO cart_items (user_id, menu_item_id, quantity) VALUES ($1, $2, $3) RETURNING *`,
      [userId, menuItemId, quantity]
    );
    return inserted.rows[0];
  }
};

export const updateCartItemQuantity = async (cartItemId, quantity) => {
  const { rows } = await pool.query(
    `UPDATE cart_items SET quantity = $1 WHERE id = $2 RETURNING *`,
    [quantity, cartItemId]
  );
  return rows[0];
};

export const removeCartItem = async (cartItemId) => {
  await pool.query(`DELETE FROM cart_items WHERE id = $1`, [cartItemId]);
};