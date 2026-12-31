
import {
  addTask,
  completeTask,
  deleteTask,
  exportFilteredTasks,
  filterTasks,
  listTasks
} from "./services/taskService";

const command = process.argv[2];
const value = process.argv[3];

async function main(): Promise<void> {
  try {

    // ADD TASK
    if (command === "add") {
      if (!value) {
        console.log("Please provide a task title.");
        return;
      }

      const task = await addTask(value);

      console.log("Task added successfully:");
      console.log(task);
      return;
    }

    // LIST TASKS
    if (command === "list") {
      const tasks = await listTasks();

      if (tasks.length === 0) {
        console.log("No tasks found.");
        return;
      }

      console.log("Tasks:");

      for (const task of tasks) {
        console.log(
          `${task.id} - ${task.title} - ${
            task.completed ? "Completed" : "Pending"
          }`
        );
      }

      return;
    }

    // COMPLETE TASK
    if (command === "complete") {
      if (!value) {
        console.log("Please provide a task ID.");
        return;
      }

      const task = await completeTask(value);

      console.log("Task completed successfully:");
      console.log(task);
      return;
    }

    // DELETE TASK
    if (command === "delete") {
      if (!value) {
        console.log("Please provide a task ID.");
        return;
      }

      await deleteTask(value);

      console.log("Task deleted successfully.");
      return;
    }

    // FILTER TASKS
    if (command === "filter") {
      if (!value) {
        console.log("Please enter pending or completed.");
        return;
      }

      if (value !== "pending" && value !== "completed") {
        console.log("Invalid filter. Use pending or completed.");
        return;
      }

      const completed = value === "completed";
      const tasks = await filterTasks(completed);

      if (tasks.length === 0) {
        console.log(`No ${value} tasks found.`);
        return;
      }

      console.log(`${value.toUpperCase()} TASKS:`);

      for (const task of tasks) {
        console.log(
          `${task.id} - ${task.title} - ${
            task.completed ? "Completed" : "Pending"
          }`
        );
      }

      return;
    }

    // EXPORT FILTERED TASKS
    if (command === "export") {
      if (!value) {
        console.log("Please enter pending or completed.");
        return;
      }

      if (value !== "pending" && value !== "completed") {
        console.log("Invalid export type. Use pending or completed.");
        return;
      }

      const filename = await exportFilteredTasks(
        value === "completed"
      );

      console.log(`${value} tasks exported successfully!`);
      console.log(`File created: data/${filename}`);

      return;
    }

    // UNKNOWN COMMAND
    console.log("Unknown command.");
    console.log(
      "Available commands: add, list, complete, delete, filter, export"
    );

  } catch (error: unknown) {
    console.error(
      error instanceof Error
        ? error.message
        : "Something went wrong."
    );
  }
}

main();
