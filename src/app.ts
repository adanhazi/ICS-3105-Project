import express from "express";
import { buildRoutes } from "./http/routes";
import { authMiddleware } from "./http/middleware/auth";
import { errorHandler } from "./http/middleware/errorHandler";
import { CommandBus } from "./patterns/command/CommandBus";

import { MemoryUserRepository } from "./repositories/memory/MemoryUserRepository";
import { MemoryProjectRepository } from "./repositories/memory/MemoryProjectRepository";
import { MemoryTaskRepository } from "./repositories/memory/MemoryTaskRepository";

import { ProjectService } from "./services/ProjectService";
import { TaskService } from "./services/TaskService";
import { NotificationService } from "./services/NotificationService";
import { Role } from "./domain/Role";
import { User } from "./domain/User";

export async function buildApp() {
  const app = express();
  app.use(express.json());

  // Repos
  const users = new MemoryUserRepository();
  const projects = new MemoryProjectRepository();
  const tasks = new MemoryTaskRepository();

  // Seed users
  await users.save(new User("u-admin", "Admin", "admin@example.com", new Role("ADMIN")));
  await users.save(new User("u-pm", "Project Manager", "pm@example.com", new Role("PROJECT_MANAGER")));
  await users.save(new User("u-tm1", "Team Member 1", "tm1@example.com", new Role("TEAM_MEMBER")));
  await users.save(new User("u-tm2", "Team Member 2", "tm2@example.com", new Role("TEAM_MEMBER")));

  // Services (DIP: depend on interfaces)
  const notifier = new NotificationService(users);
  const projectService = new ProjectService(projects);
  const taskService = new TaskService(projects, tasks, users, notifier);

  // Command bus
  const bus = new CommandBus();

  // Auth
  app.use(authMiddleware(users));

  // Routes
  app.use(buildRoutes(bus, projectService, taskService));

  // Errors
  app.use(errorHandler);

  return app;
}
