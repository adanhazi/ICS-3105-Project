import { Router } from "express";
import { CommandBus } from "../../patterns/command/CommandBus";
import { CreateProjectCommand } from "../../patterns/command/CreateProjectCommand";
import { CreateTaskCommand } from "../../patterns/command/CreateTaskCommand";
import { ProjectService } from "../../services/ProjectService";
import { TaskService } from "../../services/TaskService";
import { AuthedRequest } from "../middleware/auth";
import { AccessControl } from "../../services/AccessControl";

export function projectsRoutes(bus: CommandBus, projectService: ProjectService, taskService: TaskService) {
  const r = Router();

  r.post("/", async (req: AuthedRequest, res, next) => {
    try {
      AccessControl.requireRole(req.user!.role.name, ["ADMIN", "PROJECT_MANAGER"]);
      const cmd = new CreateProjectCommand(projectService, {
        name: String(req.body?.name ?? ""),
        description: String(req.body?.description ?? ""),
        createdBy: req.user!.id
      });
      const project = await bus.run(cmd);
      res.json(project);
    } catch (e) { next(e); }
  });

  r.get("/", async (_req, res, next) => {
    try {
      res.json(await projectService.listProjects());
    } catch (e) { next(e); }
  });

  r.get("/:projectId", async (req, res, next) => {
    try {
      const project = await projectService.getProject(String(req.params.projectId));
      res.json({
        id: project.id,
        name: project.name,
        description: project.description,
        createdBy: project.createdBy,
        createdAt: project.createdAt,
        tasks: project.getTasks().map(t => ({
          id: t.id,
          title: t.title,
          priority: t.priority,
          state: t.getCurrentState(),
          assigneeId: t.getAssigneeId()
        }))
      });
    } catch (e) { next(e); }
  });

  r.post("/:projectId/tasks", async (req: AuthedRequest, res, next) => {
    try {
      AccessControl.requireRole(req.user!.role.name, ["ADMIN", "PROJECT_MANAGER"]);
      const cmd = new CreateTaskCommand(taskService, {
        projectId: String(req.params.projectId),
        title: String(req.body?.title ?? ""),
        description: String(req.body?.description ?? ""),
        priority: String(req.body?.priority ?? "MEDIUM"),
        deadline: req.body?.deadline ?? null
      });
      const task = await bus.run(cmd);
      res.json({
        id: task.id,
        projectId: task.projectId,
        title: task.title,
        description: task.description,
        priority: task.priority,
        deadline: task.deadline,
        state: task.getCurrentState(),
        assigneeId: task.getAssigneeId()
      });
    } catch (e) { next(e); }
  });

  return r;
}
