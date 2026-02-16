import {
  checkPaymentExistsQuery,
  createCashPaymentQuery,
  createMobileMoneyPaymentQuery,
  confirmOrderQuery
} from "../queries/payment.queries.js";

import { createReceiptQuery, checkReceiptExistsQuery } from "../queries/receipt.queries.js";
import QRCode from "qrcode";


export const payWithCash = async (req, res) => {
  const { orderId } = req.body;

  // Prevent duplicate payment
  const exists = await checkPaymentExistsQuery(orderId);
  if (exists.rows.length > 0) {
    return res.status(400).json({
      status: "error",
      message: "Payment already exists for this order"
    });
  }

  const paymentRes = await createCashPaymentQuery(orderId);
  const orderRes = await confirmOrderQuery(orderId);
 // Generate Receipt
  let receipt = await checkReceiptExistsQuery(orderId);
  if (receipt.rows.length === 0) {
    // Create QR Code content (e.g., order details URL)
    const qrContent = `https://yourdomain.com/receipts/${orderId}`;
    const qrCode = await QRCode.toDataURL(qrContent);

    const receiptRes = await createReceiptQuery(orderId, qrCode);
    receipt = receiptRes;
  }
  res.json({
    status: "success",
    message: "Cash payment selected. Pay at counter.",
    payment: paymentRes.rows[0],
    order: orderRes.rows[0],
    receipt: receipt.rows[0]

  });
};

export const payWithMobileMoney = async (req, res) => {
  const { orderId } = req.body;

  // Prevent duplicate payment
  const exists = await checkPaymentExistsQuery(orderId);
  if (exists.rows.length > 0) {
    return res.status(400).json({
      status: "error",
      message: "Payment already exists for this order"
    });
  }

  const paymentRes = await createMobileMoneyPaymentQuery(orderId);
  const orderRes = await confirmOrderQuery(orderId);

   let receipt = await checkReceiptExistsQuery(orderId);
  if (receipt.rows.length === 0) {
    const qrContent = `https://yourdomain.com/receipts/${orderId}`;
    const qrCode = await QRCode.toDataURL(qrContent);

    const receiptRes = await createReceiptQuery(orderId, qrCode);
    receipt = receiptRes;
  }
  res.json({
    status: "success",
    message: "Mobile money payment successful",
    payment: paymentRes.rows[0],
    order: orderRes.rows[0],
    receipt: receipt.rows[0]
  });
};

// Get all payments
export const getPayments = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT p.id, p.method, p.amount, p.status, o.order_number
            FROM payments p
            JOIN orders o ON p.order_id = o.id
            ORDER BY p.created_at DESC
        `);
        res.json({ status: "success", data: result.rows });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
};

// Update payment status
export const updatePaymentStatus = async (req, res) => {
    const { paymentId } = req.params;
    const { status } = req.body;
    try {
        const result = await pool.query(
            "UPDATE payments SET status=$1 WHERE id=$2 RETURNING *",
            [status, paymentId]
        );
        res.json({ status: "success", data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ status: "error", message: err.message });
    }
};

