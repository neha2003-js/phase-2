import {
    getCurrentDirectory,
    getEnvironment,
    getJsonOutput,
    getMemoryInfo,
    getOperatingSystem,
    getVersion
} from "./systemInfo";

const args = process.argv.slice(2);
const jsonMode = args.includes("--json");
const command = args.find((arg) => !arg.startsWith("--"));
const availableCommands = ["version", "os", "memory", "cwd", "env"];

if (jsonMode) {
  const data = command ? getJsonOutput(command) : null;
  if (data) {
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.log(
      JSON.stringify({ error: "Invalid command", availableCommands }, null, 2)
    );
  }
} else {
  switch (command) {
    case "version":
      console.log(getVersion());
      break;
    case "os":
      console.log(getOperatingSystem());
      break;
    case "memory":
      console.log(getMemoryInfo());
      break;
    case "cwd":
      console.log(getCurrentDirectory());
      break;
    case "env":
      console.log(getEnvironment());
      break;
    default:
      console.log("Invalid command.");
      console.log("Available commands: version, os, memory, cwd, env");
  }
}
