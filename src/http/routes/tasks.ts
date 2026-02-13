import { Router } from "express";
import { CommandBus } from "../../patterns/command/CommandBus";
import { AssignTaskCommand } from "../../patterns/command/AssignTaskCommand";
import { ChangeTaskStatusCommand } from "../../patterns/command/ChangeTaskStatusCommand";
import { AddCommentCommand } from "../../patterns/command/AddCommentCommand";
import { AddAttachmentCommand } from "../../patterns/command/AddAttachmentCommand";
import { TaskService } from "../../services/TaskService";
import { AuthedRequest } from "../middleware/auth";
import { AccessControl } from "../../services/AccessControl";

export function tasksRoutes(bus: CommandBus, taskService: TaskService) {
  const r = Router();

  r.get("/:taskId", async (req, res, next) => {
    try {
      const task = await taskService.getTask(String(req.params.taskId));
      res.json({
        id: task.id,
        projectId: task.projectId,
        title: task.title,
        description: task.description,
        priority: task.priority,
        deadline: task.deadline,
        state: task.getCurrentState(),
        assigneeId: task.getAssigneeId(),
        comments: task.getComments(),
        attachments: task.getAttachments()
      });
    } catch (e) { next(e); }
  });

  r.post("/:taskId/assign", async (req: AuthedRequest, res, next) => {
    try {
      AccessControl.requireRole(req.user!.role.name, ["ADMIN", "PROJECT_MANAGER"]);
      const cmd = new AssignTaskCommand(taskService, {
        taskId: String(req.params.taskId),
        candidateUserIds: Array.isArray(req.body?.candidateUserIds)
          ? req.body.candidateUserIds.map(String)
          : [String(req.body?.assigneeId ?? "")].filter(Boolean),
        strategy: (String(req.body?.strategy ?? "MANUAL").toUpperCase() as any),
        preferredAssigneeId: req.body?.assigneeId ? String(req.body.assigneeId) : undefined
      });

      const task = await bus.run(cmd);
      res.json({ id: task.id, assigneeId: task.getAssigneeId(), state: task.getCurrentState() });
    } catch (e) { next(e); }
  });

  r.post("/:taskId/status", async (req: AuthedRequest, res, next) => {
    try {
      // Team members can update status of tasks assigned to them; PM/Admin can update any task.
      const task = await taskService.getTask(String(req.params.taskId));

      if (req.user!.role.name === "TEAM_MEMBER") {
        if (task.getAssigneeId() !== req.user!.id) {
          throw new Error("Forbidden: insufficient permissions");
        }
      }

      const cmd = new ChangeTaskStatusCommand(taskService, {
        taskId: String(req.params.taskId),
        to: String(req.body?.to ?? "").toUpperCase() as any
      });

      const updated = await bus.run(cmd);
      res.json({ id: updated.id, state: updated.getCurrentState() });
    } catch (e) { next(e); }
  });

  r.post("/:taskId/comments", async (req: AuthedRequest, res, next) => {
    try {
      const cmd = new AddCommentCommand(taskService, {
        taskId: String(req.params.taskId),
        authorId: req.user!.id,
        text: String(req.body?.text ?? "")
      });
      const task = await bus.run(cmd);
      res.json({ id: task.id, comments: task.getComments() });
    } catch (e) { next(e); }
  });

  r.post("/:taskId/attachments", async (req: AuthedRequest, res, next) => {
    try {
      const cmd = new AddAttachmentCommand(taskService, {
        taskId: String(req.params.taskId),
        uploadedBy: req.user!.id,
        fileName: String(req.body?.fileName ?? ""),
        url: String(req.body?.url ?? "")
      });
      const task = await bus.run(cmd);
      res.json({ id: task.id, attachments: task.getAttachments() });
    } catch (e) { next(e); }
  });

  return r;
}
