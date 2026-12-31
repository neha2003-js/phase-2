import {
    beforeEach,
    describe,
    expect,
    jest,
    test
} from "@jest/globals";

import { readTasks, writeTasks } from "../src/repository/taskRepository";
import {
    addTask,
    listTasks
} from "../src/services/taskService";
import { Task } from "../src/types/task";


jest.mock("../src/repository/taskRepository", () => ({
    readTasks: jest.fn(),
    writeTasks: jest.fn()
}));

const mockReadTasks = readTasks as jest.MockedFunction<typeof readTasks>;
const mockWriteTasks = writeTasks as jest.MockedFunction<typeof writeTasks>;

describe("Task Service Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should add a new task", async () => {

        mockReadTasks.mockResolvedValue([]);
        mockWriteTasks.mockResolvedValue(undefined);

        const result = await addTask("Learn Jest");

        expect(result.title).toBe("Learn Jest");
        expect(result.completed).toBe(false);
        expect(mockWriteTasks).toHaveBeenCalled();
    });

    test("should list all tasks", async () => {

        const sampleTasks: Task[] = [
            {
                id: "123",
                title: "Learn TypeScript",
                completed: false
            }
        ];

        mockReadTasks.mockResolvedValue(sampleTasks);

        const result = await listTasks();

        expect(result).toEqual(sampleTasks);
        expect(result.length).toBe(1);
    });
    

});
