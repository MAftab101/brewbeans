import "dotenv/config";

import express from "express";
import cors from "cors";
import colors from "colors";
import dns from "dns";

import connectDB from "./config/connectDB.js";

import { userRouter } from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

import { erorrHandler } from "./middlewares/errorMiddleWare.js";
import authMiddleware from "./middlewares/authMiddleWare.js";

import {
  getUserProfile,
  updateUserProfile,
} from "./controllers/ProfileController.js";

const app = express();

// DNS Configuration
dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Middlewares
app.use(
  cors({
    origin: process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(",").map((url) => url.trim())
      : true,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BrewBeans Backend API is Running!",
  });
});

// User Authentication Routes
app.use(userRouter);

// User Profile APIs
app.get("/user-profile", authMiddleware, getUserProfile);
app.put("/user-profile", authMiddleware, updateUserProfile);

// Product APIs
app.use("/api/products", productRoutes);

// Payment APIs
app.use("/api", paymentRoutes);

// Error Handler
app.use(erorrHandler);

// Server Configuration
const PORT = process.env.PORT || 5174;

// Start Server After Database Connection
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`BrewBeans Server Started At Port ${PORT}`.yellow);
    });
  } catch (error) {
    console.error("Server Startup Failed:".red, error.message);

    process.exit(1);
  }
};

startServer();
