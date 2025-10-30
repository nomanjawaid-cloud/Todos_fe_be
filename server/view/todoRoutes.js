import express from "express";
import {
  addTodo,
  deleteTodo,
  getAllTodos,
  updateTodo,
} from "../controller/todoController.js";

const router = express.Router();

// TODO routes without authentication (public routes)
router.get("/getAll", getAllTodos);
router.post("/addTodo", addTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
