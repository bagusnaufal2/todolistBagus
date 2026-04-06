const express = require("express");
const { authMiddleware } = require("../middleware/auth");
const {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
} = require("../controllers/taskController");

const taskRouter = express.Router();

taskRouter.use(authMiddleware);
taskRouter.get("/", getTasks);
taskRouter.post("/", createTask);
taskRouter.put("/:id", updateTask);
taskRouter.patch("/:id/toggle", toggleTask);
taskRouter.delete("/:id", deleteTask);

module.exports = { taskRouter };
