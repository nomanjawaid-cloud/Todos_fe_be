//With Rich Text Editor
import { Sequelize } from "sequelize";
import { createTodoModel } from "../model/todoSchema.js";
import { createUserModel } from "../model/userSchema.js";

// Initialize Sequelize
export const sequelize = new Sequelize("todos_final", "postgres", "12345", {
  host: "localhost",
  dialect: "postgres",
  // logging: console.log(),
  logging: (msg) => console.log(msg),
  port: 5432,
});

// Initialize models at module level
export const UserModel = createUserModel(sequelize);
export const TodoModel = createTodoModel(sequelize);

// Define associations AFTER model creation
UserModel.hasMany(TodoModel, { foreignKey: "userId" });
TodoModel.belongsTo(UserModel, { foreignKey: "userId" });

export const connection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");

    await sequelize.sync({ force: false }); // This will create/recreate tables
    console.log("Database synchronized successfully.");
    console.log("Tables created: users, todos");
  } catch (error) {
    console.error(" Unable to connect to the database:", error);
  }
};

// export { UserModel, TodoModel };
