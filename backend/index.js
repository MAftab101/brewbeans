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

dns.setServers(["1.1.1.1", "8.8.8.8"]);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
connectDB();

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

// Server
const PORT = process.env.PORT || 5174;

app.listen(PORT, () => {
  console.log(`Server Started At ${PORT}`.yellow);
});
