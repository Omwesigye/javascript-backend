import bcrypt from "bcryptjs";
import {pool} from "./src/config/db.js"; // your DB pool
import { v4 as uuidv4 } from "uuid";

// Change these values for your admin
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin12345";

const addAdmin = async () => {
  try {
    // 1️⃣ Check if admin already exists
    const check = await pool.query('SELECT * FROM "users" WHERE email=$1', [ADMIN_EMAIL]);
    if (check.rows.length > 0) {
      console.log("Admin already exists");
      process.exit(0);
    }

    // 2️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);

    // 3️⃣ Insert admin into DB
    const result = await pool.query(
      `INSERT INTO "users" (id, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`,
      [uuidv4(), ADMIN_EMAIL, hashedPassword, "ADMIN"]
    );

    console.log("Admin created successfully:", result.rows[0]);
    process.exit(0);
  } catch (err) {
    console.error("Error creating admin:", err.message);
    process.exit(1);
  }
};

addAdmin();
