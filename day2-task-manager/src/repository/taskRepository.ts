import { promises as fs } from "fs";
import * as path from "path";
import { Task } from "../types/task";
const DATA_FILE = path.join(process.cwd(), "data", "tasks.json");

export async function readTasks(): Promise<Task[]> {
try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    const tasks: unknown = JSON.parse(data);
    if (!Array.isArray(tasks)) {
    throw new Error("Invalid task data");
    }

    return tasks as Task[];
} catch (error: unknown) {
    if (
    error instanceof Error &&
    "code" in error &&
    (error as NodeJS.ErrnoException).code === "ENOENT"
    ) {
    return [];
    }

    throw error;
    }
 }

export async function writeTasks(tasks: Task[]): Promise<void> {
await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });

await fs.writeFile(
    DATA_FILE,
    JSON.stringify(tasks, null, 2),
    "utf-8"
);
}

export async function exportTasksToFile(
tasks: Task[],
filename: string
): Promise<void> {
const exportFile = path.join(
    process.cwd(),
    "data",
    filename
);

await fs.mkdir(path.dirname(exportFile), {
    recursive: true
});

await fs.writeFile(
    exportFile,
    JSON.stringify(tasks, null, 2),
    "utf-8"
);}
