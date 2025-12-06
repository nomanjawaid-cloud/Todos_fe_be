// import express from "express";
// import { register, login } from "../controller/authController.js";

// const router = express.Router();

// // Authentication routes only
// router.post("/register", register);
// router.post("/login", login);

// export default router;

import express from "express";
import {
  register,
  login,
  refresh,
  logout,
  me,
} from "../controller/authController.js";

const router = express.Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.get("/me", me);

export default router;
