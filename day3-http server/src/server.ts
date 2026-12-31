import { createServer } from "node:http";
import {
    addTask,
    deleteTask,
    getTaskById,
    listTasks,
    updateTask
} from "./services/taskService";

const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  try {
    if (req.method === "GET" && req.url === "/") {
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          message: "Welcome to Task Manager API"
        })
      );
      return;
    }
    if (req.method === "GET" && req.url === "/health"){
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          success: true,
          message: "Server is running"
        })
      );
      return;
    }
    if (req.method === "GET" && req.url === "/tasks") {
      const tasks = await listTasks();

      res.statusCode = 200;
      res.end(
        JSON.stringify({
          success: true,
          data: tasks
        })
      );
      return;
      
    }
    if(req.method === "GET" && req.url?.startsWith("/tasks/")){
      const taskId = req.url.split("/")[2];
      const task = await getTaskById(taskId);
      if (!task)  {
        res.statusCode = 404;
        res.end(
          JSON.stringify({
            success: false,
            message:"Task not found"
          })
        );
        return;
      }
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          success:true,
          data: task
        })
      );
      return;
    }
    // POST /tasks
if (req.method === "POST" && req.url === "/tasks") {
  let body = "";

  for await (const chunk of req) {
    body += chunk.toString();
  }

  let parsedBody: { title?: unknown };

  try {
    parsedBody = JSON.parse(body);
  } catch {
    res.statusCode = 400;
    res.end(
      JSON.stringify({
        success: false,
        message: "Invalid JSON"
      })
    );
    return;
  }

  if (
    typeof parsedBody.title !== "string" ||
    !parsedBody.title.trim()
  ) {
    res.statusCode = 400;
    res.end(
      JSON.stringify({
        success: false,
        message: "Task title is required"
      })
    );
    return;
  }

  const newTask = await addTask(parsedBody.title.trim());

  res.statusCode = 201;
  res.end(
    JSON.stringify({
      success: true,
      data: newTask
    })
  );
  return;
}

if (req.method === "PATCH" && req.url?.startsWith("/tasks/")) {
  const taskId = req.url.split("/")[2];

  let body = "";

  for await (const chunk of req) {
    body += chunk.toString();
  }

  let parsedBody: { title?: unknown; completed?: unknown };

  try {
    parsedBody = JSON.parse(body);
  } catch {
    res.statusCode = 400;
    res.end(JSON.stringify({
      success: false,
      message: "Invalid JSON"
    }));
    return;
  }

  if (
    (parsedBody.title !== undefined &&
      (typeof parsedBody.title !== "string" || !parsedBody.title.trim())) ||
    (parsedBody.completed !== undefined &&
      typeof parsedBody.completed !== "boolean") ||
    (parsedBody.title === undefined && parsedBody.completed === undefined)
  ) {
    res.statusCode = 400;
    res.end(JSON.stringify({
      success: false,
      message: "Invalid task data"
    }));
    return;
  }

  try {
    const updatedTask = await updateTask(taskId, {
      ...(parsedBody.title !== undefined
        ? { title: parsedBody.title.trim() as string }
        : {}),
      ...(parsedBody.completed !== undefined
        ? { completed: parsedBody.completed as boolean }
        : {})
    });

    res.statusCode = 200;
    res.end(JSON.stringify({
      success: true,
      data: updatedTask
    }));
  } catch (error) {
    res.statusCode = 404;
    res.end(JSON.stringify({
      success: false,
      message: "Task not found"
    }));
  }

  return;
}

if (req.method === "DELETE" && req.url?.startsWith("/tasks/")) {
  const taskId = req.url.split("/")[2];

  try {
    await deleteTask(taskId);

    res.statusCode = 200;
    res.end(JSON.stringify({
      success: true,
      message: "Task deleted successfully"
    }));
  } catch (error) {
    res.statusCode = 404;
    res.end(JSON.stringify({
      success: false,
      message: "Task not found"
    }));
  }

  return;
}


    res.statusCode = 404;
    res.end(
      JSON.stringify({
        success: false,
        message: "Route not found"
      })
    );

  } catch (error) {
    res.statusCode = 500;
    res.end(
      JSON.stringify({
        success: false,
        message: "Internal server error"
      })
    );
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

