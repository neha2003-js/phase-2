import * as os from "os";

export function getVersion(): string {
  return process.version;
}

export function getOperatingSystem(): string {
  return `Operating System: ${os.platform()}
Architecture: ${os.arch()}`;
}

export function getMemoryInfo(): string {
  return `Total Memory: ${(os.totalmem() / 1024 ** 3).toFixed(2)} GB
Free Memory: ${(os.freemem() / 1024 ** 3).toFixed(2)} GB`;
}

export function getCurrentDirectory(): string {
  return process.cwd();
}

export function getEnvironment(): string {
  return process.env.NODE_ENV || "development";
}

export function getJsonOutput(
  command: string
): Record<string, string | number> | null {
  switch (command) {
    case "version":
      return { version: process.version };
    case "os":
      return { platform: os.platform(), architecture: os.arch() };
    case "memory":
      return {
        totalMemoryGB: Number((os.totalmem() / 1024 ** 3).toFixed(2)),
        freeMemoryGB: Number((os.freemem() / 1024 ** 3).toFixed(2))
      };
    case "cwd":
      return { cwd: process.cwd() };
    case "env":
      return { environment: process.env.NODE_ENV || "development" };
    default:
      return null;
  }
}
