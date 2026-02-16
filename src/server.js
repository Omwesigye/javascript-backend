import express from "express";
import cookieParser from "cookie-parser";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";




// Import Routes
import authRoutes from "./routes/authRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import receiptRoutes from "./routes/receiptRoutes.js";
import reviewRoutes from './routes/reviewRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import adminMenuRoutes from './routes/adminMenuRoutes.js';
import adminCategoryRoutes from "./routes/adminCategoryRoutes.js";
import adminOrderRoutes from "./routes/AdminOrderRoutes.js";


config();
connectDB();

const app = express();

// Body parsing middlwares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser (for reading JWT from cookies)
app.use(cookieParser());


// API Routes
app.use("/auth", authRoutes);
app.use("/menu", menuRoutes);
app.use("/cart", cartRoutes);
app.use("/order", orderRoutes);
app.use("/payment", paymentRoutes);
app.use("/receipt", receiptRoutes);
app.use('/reviews', reviewRoutes);       
app.use('/messages', messageRoutes);  
app.use('/admin', adminMenuRoutes); 
app.use("/admin", adminCategoryRoutes); 
app.use("/admin", adminOrderRoutes); 
 


const port = 5001;
const server = app.listen(port, () => {
  console.log(`Server running on PORT ${port}`);
});

// Handle unhandled promise rejections (e.g., database connection errors)
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

// Handle uncaught exceptions
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disconnectDB();
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully");
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});
