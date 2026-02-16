import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";
import { adminOnly } from "./adminMiddleware.js";

export const authMiddleware = async (req, res, next) => {
  let token;

  // 1. Get token from Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }
  // 2. Or from cookie
  else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return res.status(401).json({ error: "No token, authorization denied" });
  }

  try {
    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Authorization header:", req.headers.authorization);
console.log("Cookie jwt:", req.cookies?.jwt);

try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("Decoded token:", decoded);
} catch (err) {
  console.error("JWT verify failed:", err.name, err.message);
}


    // 4. Get user from DB
    const result = await pool.query(
      'SELECT id, email, role FROM "users" WHERE id = $1',
      [decoded.id]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    // 5. Attach user to request
    req.user = result.rows[0];

    next();
  } catch (err) {
    console.error("Auth middleware error:", err.name, err.message);
    return res.status(401).json({ error: "Token is not valid" });
  }
  
};
