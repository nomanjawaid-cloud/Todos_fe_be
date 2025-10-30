import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import todoRouter from "./view/todoRoutes.js";
import authRoutes from "./view/authRoutes.js";
import { connection } from "./postgres/postgres.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// CORS Setup
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// API Routes
app.use("/auth", authRoutes); // Only auth routes
app.use("/todos", todoRouter); // Only todo routes
// app.use("/user", userRoutes); //- This is duplicate

// Initialize database connection
connection();
dotenv.config();

// Server Start
app.listen(8001, () => console.log("Server listening on port 8001"));
