import { NextFunction, Request, Response } from "express";
import {
    addTask,
    deleteTask,
    getTaskById,
    listTasks,
    updateTask
} from "../services/taskService";
export async function getAllTasks(
req: Request,
res: Response,
next: NextFunction
): Promise<void> {
try {
    const tasks = await listTasks();
    res.status(200).json({
    success: true,
    data: tasks
    });
} catch (error) {
    next(error);
}
}
export async function getTask(
req: Request,
res: Response,
next: NextFunction
 ): Promise<void> {
try {
    const taskId = Array.isArray(req.params.id)
    ? req.params.id[0] ?? ""
    : req.params.id;
    const task = await getTaskById(taskId);
    if (!task) {
    res.status(404).json({
        success: false,
        message: "Task not found"
    });
    return;
    }
    res.status(200).json({
    success: true,
    data: task
    });
} catch (error) {
    next(error);
}
}
export async function createTask(
req: Request,
res: Response,
next: NextFunction
): Promise<void> {
try {
    const { title } = req.body;
    if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({
        success: false,
        message: "Task title is required"
    });
    return;
    }

    const task = await addTask(title.trim());

    res.status(201).json({
    success: true,
    data: task
    });
} catch (error) {
    next(error);
}
}
// Update an existing task
export async function updateTaskController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { title, completed } = req.body;

    if (
      (title !== undefined && (typeof title !== "string" || !title.trim())) ||
      (completed !== undefined && typeof completed !== "boolean") ||
      (title === undefined && completed === undefined)
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid task data"
      });
      return;
    }

const taskId = String(req.params.id);

const updatedTask = await updateTask(taskId, {
      ...(title !== undefined ? { title: title.trim() } : {}),
      ...(completed !== undefined ? { completed } : {})
    });

    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
}
// Delete an existing task
export async function deleteTaskController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const taskId = String(req.params.id);

await deleteTask(taskId);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    next(error);
  }
}
