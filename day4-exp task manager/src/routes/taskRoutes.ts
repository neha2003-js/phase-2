import { Router } from "express";
import {
    createTask,
    deleteTaskController,
    getAllTasks,
    getTask,
    updateTaskController
} from "../controllers/taskController";

const router = Router();

router.get("/", getAllTasks);

router.get("/:id", getTask);

router.post("/", createTask);

router.patch("/:id", updateTaskController);

router.delete("/:id", deleteTaskController);

export default router;

