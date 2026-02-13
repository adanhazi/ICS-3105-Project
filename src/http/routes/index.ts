import { Router } from "express";
import { CommandBus } from "../../patterns/command/CommandBus";
import { ProjectService } from "../../services/ProjectService";
import { TaskService } from "../../services/TaskService";
import { projectsRoutes } from "./projects";
import { tasksRoutes } from "./tasks";

export function buildRoutes(bus: CommandBus, projectService: ProjectService, taskService: TaskService) {
  const r = Router();
  r.use("/projects", projectsRoutes(bus, projectService, taskService));
  r.use("/tasks", tasksRoutes(bus, taskService));
  return r;
}
