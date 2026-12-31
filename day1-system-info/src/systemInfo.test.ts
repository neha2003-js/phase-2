import * as os from "os";
import {
    getCurrentDirectory,
    getEnvironment,
    getJsonOutput,
    getMemoryInfo,
    getOperatingSystem,
    getVersion
} from "./systemInfo";

describe("systemInfo", () => {
  test("getVersion returns the Node.js version", () => {
    expect(getVersion()).toBe(process.version);
  });

  test("getOperatingSystem includes platform and architecture", () => {
    const result = getOperatingSystem();
    expect(result).toContain(`Operating System: ${os.platform()}`);
    expect(result).toContain(`Architecture: ${os.arch()}`);
  });

  test("getMemoryInfo returns total and free memory in GB", () => {
    const result = getMemoryInfo();
    expect(result).toMatch(/Total Memory: \d+\.\d{2} GB/);
    expect(result).toMatch(/Free Memory: \d+\.\d{2} GB/);
  });

  test("getCurrentDirectory returns the current working directory", () => {
    expect(getCurrentDirectory()).toBe(process.cwd());
  });

  describe("getEnvironment", () => {
    const original = process.env.NODE_ENV;

    afterEach(() => {
      if (original === undefined) {
        delete process.env.NODE_ENV;
      } else {
        process.env.NODE_ENV = original;
      }
    });

    test("returns 'development' when NODE_ENV is not set", () => {
      delete process.env.NODE_ENV;
      expect(getEnvironment()).toBe("development");
    });

    test("returns the NODE_ENV value when it is set", () => {
      process.env.NODE_ENV = "production";
      expect(getEnvironment()).toBe("production");
    });
  });

  describe("getJsonOutput", () => {
    test("returns the version as an object", () => {
      expect(getJsonOutput("version")).toEqual({ version: process.version });
    });

    test("returns memory values as numbers", () => {
      const result = getJsonOutput("memory");
      expect(typeof result?.totalMemoryGB).toBe("number");
      expect(typeof result?.freeMemoryGB).toBe("number");
    });

    test("returns null for an invalid command", () => {
      expect(getJsonOutput("hello")).toBeNull();
    });
  });
});