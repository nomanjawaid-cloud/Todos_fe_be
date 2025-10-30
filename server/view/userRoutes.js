import express from "express";
import {
  register,
  login,
  refresh,
  logout,
  me,
} from "../controller/authController.js";
import { authenticateMiddleware } from "../middleware/authenticate.js";

const router = express.Router();

// Apply authentication middleware to protected routes
router.get("/auth/me", authenticateMiddleware, me);
router.post("/auth/refresh", refresh);
router.post("/auth/logout", logout);

// Public routes
router.post("/auth/register", register);
router.post("/auth/login", login);

export default router;
