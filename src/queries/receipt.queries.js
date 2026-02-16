import { pool } from "../config/db.js";

export const checkReceiptExistsQuery = (orderId) => {
  return pool.query("SELECT * FROM receipts WHERE order_id = $1", [orderId]);
};

export const createReceiptQuery = (orderId, qrCode) => {
  return pool.query(
    "INSERT INTO receipts (order_id, qr_code) VALUES ($1, $2) RETURNING *",
    [orderId, qrCode]
  );
};
