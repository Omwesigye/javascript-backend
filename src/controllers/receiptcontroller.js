import { pool } from "../config/db.js";

export const getReceiptByQRCode = async (req, res) => {
  const { orderId } = req.params; 

  try {
    const receiptRes = await pool.query(
      `SELECT r.id as receipt_id, r.qr_code, r.created_at as receipt_created_at,
              o.id as order_id, o.order_number, o.status, o.total_amount, o.created_at as order_created_at,
              p.id as payment_id, p.method as payment_method, p.amount as payment_amount, p.status as payment_status,
              u.id as user_id, u.email as user_email,
              json_agg(json_build_object(
                'menu_item_id', mi.id,
                'name', mi.name,
                'quantity', oi.quantity,
                'price', oi.price
              )) as items
       FROM receipts r
       JOIN orders o ON o.id = r.order_id
       JOIN payments p ON p.order_id = o.id
       JOIN users u ON u.id = o.user_id
       JOIN order_items oi ON oi.order_id = o.id
       JOIN menu_items mi ON mi.id = oi.menu_item_id
       WHERE o.id = $1
       GROUP BY r.id, o.id, p.id, u.id`,
      [orderId]
    );

    if (receiptRes.rows.length === 0) {
      return res.status(404).json({ status: "error", message: "Receipt not found" });
    }

    res.json({ status: "success", data: receiptRes.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error", message: "Server error" });
  }
};
