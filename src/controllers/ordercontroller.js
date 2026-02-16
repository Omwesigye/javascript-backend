import crypto from "crypto";
import { pool } from "../config/db.js";
import {
  getCartItemsByUser,
  createOrderQuery,
  insertOrderItemQuery,
  clearCartQuery,getOrdersByUserQuery 
} from "../queries/order.queries.js";

export const createOrder = async (req, res) => {
  const userId = req.user.id;
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Get cart items
    const cartRes = await getCartItemsByUser(client, userId);

    if (cartRes.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({
        status: "error",
        message: "Cart is empty"
      });
    }

    //Calculate total
    const totalAmount = cartRes.rows.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Generate order number
    const orderNumber = `ORD-${crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase()}`;

    //  Create order → STATUS DEFAULT = PENDING
    const orderRes = await createOrderQuery(
      client,
      orderNumber,
      userId,
      totalAmount
    );

    const order = orderRes.rows[0];

    // Insert order items
    for (const item of cartRes.rows) {
      await insertOrderItemQuery(
        client,
        order.id,
        item.menu_item_id,
        item.quantity,
        item.price
      );
    }

    //  Clear cart
    await clearCartQuery(client, userId);

    await client.query("COMMIT");

    //STATUS IS RETURNED HERE
    res.status(201).json({
      status: "success",
      order
    });

  } catch (error) {
    await client.query("ROLLBACK");
    res.status(500).json({
      status: "error",
      message: error.message
    });
  } finally {
    client.release();
  }
};

export const getMyOrders = async (req, res) => {
  const userId = req.user.id;

  try {
    const ordersRes = await getOrdersByUserQuery(userId);

    if (ordersRes.rows.length === 0) {
      return res.status(200).json({
        status: "success",
        orders: []
      });
    }

    res.status(200).json({
      status: "success",
      orders: ordersRes.rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};




// Get all orders (admin)
export const getAllOrders = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT o.id, o.order_number, o.status, o.total_amount, u.email AS customer,
             o.created_at
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `);
    res.json({ status: "success", data: result.rows });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Get a single order with items
export const getOrderById = async (req, res) => {
  const { id } = req.params;
  try {
    // Get order details
    const orderResult = await pool.query(
      `SELECT o.id, o.order_number, o.status, o.total_amount, u.email AS customer, o.created_at
       FROM orders o
       JOIN users u ON o.user_id = u.id
       WHERE o.id=$1`,
      [id]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ status: "error", message: "Order not found" });
    }

    // Get order items
    const itemsResult = await pool.query(
      `SELECT oi.id, m.name, m.price, oi.quantity, oi.price AS total_price
       FROM order_items oi
       JOIN menu_items m ON oi.menu_item_id = m.id
       WHERE oi.order_id=$1`,
      [id]
    );

    res.json({
      status: "success",
      data: {
        ...orderResult.rows[0],
        items: itemsResult.rows,
      },
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // must be one of your ENUMs: PENDING, CONFIRMED, PREPARING, READY, COMPLETED, CANCELLED

  try {
    const result = await pool.query(
      `UPDATE orders SET status=$1 WHERE id=$2 RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ status: "error", message: "Order not found" });
    }

    res.json({ status: "success", data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
