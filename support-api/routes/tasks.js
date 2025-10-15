import express from "express";
import * as taskConrollers from "../controllers/tasks.js";

const router = express.Router();

router.get("/", taskConrollers.getAllTasks);
router.get("/:id", taskConrollers.getTaskById);
router.post("/", taskConrollers.addTask);
router.put("/:id", taskConrollers.updateTask);
router.delete("/:id", taskConrollers.deleteTaskById);

export default router;
