import dotenv from "dotenv";
dotenv.config();
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // required for Neon
});

const connectDB = async () => {
  try {
    await pool.query("SELECT 1"); // test query
    console.log("DB Connected");
  } catch (error) {
    console.error("Database connection error:");
    console.error(error); // log full error object for debugging
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await pool.end();
    console.log("DB Disconnected");
  } catch (error) {
    console.error("Error disconnecting from DB:", error.message);
  }
};

export  { pool, connectDB, disconnectDB };
