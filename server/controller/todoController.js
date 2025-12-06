// import { sequelize, TodoModel, UserModel } from "../postgres/postgres.js";

// // Get all todos (public - no authentication required)
// export const getAllTodos = async (req, res) => {
//   try {
//     console.log("Fetching all todos (public)");

//     const todos = await TodoModel.findAll({
//       include: [
//         {
//            model: sequelize.models.users,
//           Usermodel: sequelize.models.users,
//           attributes: ["name", "email"],
//         },
//       ],
//       order: [["createdAt", "DESC"]],
//     });

//     console.log(`Found ${todos.length} todos`);
//     res.status(200).json(todos);
//   } catch (error) {
//     console.error("Error fetching todos:", error);
//     console.error("Error stack:", error.stack);
//     res
//       .status(500)
//       .json({ message: "Internal Server Error", details: error.message });
//   }
// };

// // Add todo (public - no authentication required)
// export const addTodo = async (req, res) => {
//   try {
//     console.log("Add Todo Debug:");
//     console.log("Request Body:", req.body);

//     const { name, details } = req.body;

//     // Validate required fields
//     if (!name || !name.trim()) {
//       return res.status(400).json({ error: "Todo name is required" });
//     }

//     // Create todo without user association (public)
//     const todo = await TodoModel.create({
//       name: name.trim(),
//       details: details || "",
//       status: false,
//     });

//     console.log("Todo created successfully:", todo.toJSON());
//     res.status(201).json(todo);
//   } catch (error) {
//     console.error(" Error creating todo:", error);
//     console.error("Error stack:", error.stack);
//     res.status(500).json({
//       error: "Internal Server Error",
//       details: error.message,
//     });
//   }
// };

// // Update todo (public - no authentication required)
// export const updateTodo = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, details, status } = req.body;

//     const todo = await TodoModel.findByPk(id);

//     if (!todo) return res.status(404).json({ message: "Todo not found" });

//     if (name !== undefined) todo.name = name;
//     if (details !== undefined) todo.details = details;
//     if (status !== undefined) todo.status = status;

//     await todo.save();
//     res.status(200).json(todo);
//   } catch (error) {
//     console.error("Error updating todo:", error);
//     res.status(500).json({ message: "Failed to update todo" });
//   }
// };

// // Delete todo (public - no authentication required)
// export const deleteTodo = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const todo = await TodoModel.findByPk(id);

//     if (!todo) return res.status(404).json({ message: "Todo not found" });

//     await todo.destroy();
//     res.status(200).json({ message: "Todo deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting todo:", error);
//     res.status(500).json({ message: "Failed to delete todo" });
//   }
// };

import { sequelize, TodoModel, UserModel } from "../postgres/postgres.js";

// Get all todos (public - no authentication required)
export const getAllTodos = async (req, res) => {
  try {
    console.log("Fetching all todos (public)");

    const todos = await TodoModel.findAll({
      include: [
        {
           model: sequelize.models.users,
          Usermodel: sequelize.models.users,
          attributes: ["name", "email"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    console.log(`Found ${todos.length} todos`);
    res.status(200).json(todos);
  } catch (error) {
    console.error("Error fetching todos:", error);
    console.error("Error stack:", error.stack);
    res
      .status(500)
      .json({ message: "Internal Server Error", details: error.message });
  }
// };

// export const getAllTodos = async (req, res) => {
//   try {
//     console.log("Fetching all todos (public)");

//     const todos = await TodoModel.findAll({
//       // Remove user include for public todos
//       order: [["createdAt", "DESC"]],
//     });

//     console.log(`Found ${todos.length} todos`);
//     res.status(200).json(todos);
//   } catch (error) {
//     console.error("Error fetching todos:", error);
//     console.error("Error stack:", error.stack);
//     res
//       .status(500)
//       .json({ message: "Internal Server Error", details: error.message });
//   }
// };

// // Add todo (public - no authentication required)
// export const addTodo = async (req, res) => {
//   try {
//     console.log("Add Todo Debug:");
//     console.log("Request Body:", req.body);

//     const { name, details } = req.body;

//     // Validate required fields
//     if (!name || !name.trim()) {
//       return res.status(400).json({ error: "Todo name is required" });
//     }

//     // Create todo without user association (public)
//     const todo = await TodoModel.create({
//       name: name.trim(),
//       details: details || "",
//       status: false,
//     });

//     console.log("Todo created successfully:", todo.toJSON());
//     res.status(201).json(todo);
//   } catch (error) {
//     console.error(" Error creating todo:", error);
//     console.error("Error stack:", error.stack);
//     res.status(500).json({
//       error: "Internal Server Error",
//       details: error.message,
//     });
//   }
// };

// // Update todo (public - no authentication required)
// export const updateTodo = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, details, status } = req.body;

//     const todo = await TodoModel.findByPk(id);

//     if (!todo) return res.status(404).json({ message: "Todo not found" });

//     if (name !== undefined) todo.name = name;
//     if (details !== undefined) todo.details = details;
//     if (status !== undefined) todo.status = status;

//     await todo.save();
//     res.status(200).json(todo);
//   } catch (error) {
//     console.error("Error updating todo:", error);
//     res.status(500).json({ message: "Failed to update todo" });
//   }
// };

// // Delete todo (public - no authentication required)
// export const deleteTodo = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const todo = await TodoModel.findByPk(id);

//     if (!todo) return res.status(404).json({ message: "Todo not found" });

//     await todo.destroy();
//     res.status(200).json({ message: "Todo deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting todo:", error);
//     res.status(500).json({ message: "Failed to delete todo" });
//   }
// };
