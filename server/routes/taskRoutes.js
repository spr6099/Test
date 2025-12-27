import express from "express";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../controller/taskController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createTask);
router.get("/", protect, getTasks);
router.patch("/:id/status", protect, updateTaskStatus);
router.put("/:id", protect, updateTask);
router.delete("/:id", deleteTask);

export default router;
