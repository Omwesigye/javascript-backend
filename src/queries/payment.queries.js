import { pool } from "../config/db.js";


 // Prevent double payment
 
export const checkPaymentExistsQuery = (orderId) => {
  return pool.query(
    `SELECT id FROM payments WHERE order_id = $1`,
    [orderId]
  );
};


 //CASH PAYMENT → UNPAID
 
export const createCashPaymentQuery = (orderId) => {
  return pool.query(
    `INSERT INTO payments (order_id, method, amount, status)
     SELECT id, 'CASH', total_amount, 'UNPAID'
     FROM orders
     WHERE id = $1
     RETURNING *`,
    [orderId]
  );
};


 //MOBILE MONEY → PAID

export const createMobileMoneyPaymentQuery = (orderId) => {
  return pool.query(
    `INSERT INTO payments (order_id, method, amount)
     SELECT id, 'MOBILE_MONEY', total_amount
     FROM orders
     WHERE id = $1
     RETURNING *`,
    [orderId]
  );
};


 // Order confirmed after payment choice
 
export const confirmOrderQuery = (orderId) => {
  return pool.query(
    `UPDATE orders
     SET status = 'CONFIRMED'
     WHERE id = $1
     RETURNING *`,
    [orderId]
  );
};
