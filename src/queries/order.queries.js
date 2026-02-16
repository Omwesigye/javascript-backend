import { pool } from "../config/db.js";

export const getCartItemsByUser = (client, userId) => {
  return client.query(
    `SELECT c.menu_item_id, c.quantity, m.price
     FROM cart_items c
     JOIN menu_items m ON c.menu_item_id = m.id
     WHERE c.user_id = $1`,
    [userId]
  );
};

export const createOrderQuery = (
  client,
  orderNumber,
  userId,
  totalAmount
) => {
  return client.query(
    `INSERT INTO orders (order_number, user_id, total_amount)
     VALUES ($1, $2, $3)
     RETURNING 
       id,
       order_number,
       status,
       total_amount,
       user_id,
       created_at`,
    [orderNumber, userId, totalAmount]
  );
};

export const insertOrderItemQuery = (
  client,
  orderId,
  menuItemId,
  quantity,
  price
) => {
  return client.query(
    `INSERT INTO order_items
     (order_id, menu_item_id, quantity, price)
     VALUES ($1, $2, $3, $4)`,
    [orderId, menuItemId, quantity, price]
  );
};

export const clearCartQuery = (client, userId) => {
  return client.query(
    `DELETE FROM cart_items WHERE user_id = $1`,
    [userId]
  );
};


export const getOrderByIdQuery = (orderId) => {
  return pool.query(
    `SELECT * FROM orders WHERE id = $1`,
    [orderId]
  );
};


export const getOrdersByUserQuery = (userId) => {
  return pool.query(
    `SELECT 
        o.id AS order_id,
        o.order_number,
        o.status,
        o.total_amount,
        o.created_at,
        json_agg(
          json_build_object(
            'menu_item_id', oi.menu_item_id,
            'quantity', oi.quantity,
            'price', oi.price
          )
        ) AS items
     FROM orders o
     JOIN order_items oi ON o.id = oi.order_id
     WHERE o.user_id = $1
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    [userId]
  );
};