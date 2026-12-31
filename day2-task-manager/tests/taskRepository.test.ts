import { promises as fs } from "fs";
import { readTasks } from "../src/repository/taskRepository";

jest.mock("fs", () => ({
  promises: {
    readFile: jest.fn(),
    writeFile: jest.fn(),
    mkdir: jest.fn()
  }
}));

const mockReadFile = fs.readFile as unknown as jest.Mock;
cost mockwriyrfilr = fs.readFile
describe("Task Repository Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should return an empty array when file is missing", async () => {
    const error = Object.assign(new Error("File not found"), {
      code: "ENOENT"
    });
mockReadFile.mockRejectedValue((error as unknown as Node ))
    mockReadFile.mockRejectedValue(error);

    const result = await readTasks();

    expect(result).toEqual([]);
  });

  test("should show an error for invalid JSON", async () => {
    mockReadFile.mockResolvedValue("{ invalid json");

    await expect(readTasks()).rejects.toThrow();
  });

  test("should read tasks from JSON successfully", async () => {
    const sampleTasks = [
      {
        id: "123",
        title: "Learn TypeScript",
        completed: false
      }
    ];

    mockReadFile.mockResolvedValue(JSON.stringify(sampleTasks));

    const result = await readTasks();

    expect(result).toEqual(sampleTasks);
  });
});