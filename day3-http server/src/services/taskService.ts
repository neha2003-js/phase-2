import {
    exportTasksToFile,
    readTasks,
    writeTasks
} from "../repository/taskRepository";
import { Task } from "../types/task";

export async function addTask(title: string): Promise<Task> {
  const tasks = await readTasks();

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    completed: false
  };
  tasks.push(newTask);

  await writeTasks(tasks);

  return newTask;
}
export async function listTasks(): Promise<Task[]> {
  const tasks = await readTasks();

  return tasks;
}

export async function completeTask(id: string): Promise<Task> {
  const tasks = await readTasks();

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    throw new Error("Task not found");
  }

  task.completed = true;

  await writeTasks(tasks);

  return task;
}

export async function deleteTask(id: string): Promise<void> {
  const tasks = await readTasks();

  const taskExists = tasks.some((task) => task.id === id);

  if (!taskExists) {
    throw new Error("Task not found");
  }

  const remainingTasks = tasks.filter((task) => task.id !== id);

  await writeTasks(remainingTasks);
}

export async function filterTasks(
  completed: boolean
): Promise<Task[]> {
  const tasks = await readTasks();

  return tasks.filter((task) => task.completed === completed);
}

export async function exportFilteredTasks(
  completed: boolean
): Promise<string> {
  const tasks = await filterTasks(completed);

  const filename = completed
    ? "completed-tasks.json"
    : "pending-tasks.json";

  await exportTasksToFile(tasks, filename);

  return filename;
}
export async function getTaskById(id: string): Promise<Task |undefined>{
  const tasks = await readTasks();
  return tasks.find((task) => task.id === id);
}


export async function updateTask(
  id: string,
  updates: Partial<Pick<Task, "title" | "completed">>
): Promise<Task> {
  const tasks = await readTasks();

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    throw new Error("Task not found");
  }

  if (updates.title !== undefined) {
    task.title = updates.title;
  }

  if (updates.completed !== undefined) {
    task.completed = updates.completed;
  }

  await writeTasks(tasks);

  return task;
 }