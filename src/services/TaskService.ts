import { v4 as uuid } from "uuid";
import { Task, Priority } from "../domain/Task";
import { TaskStateName } from "../domain/states/TaskState";
import { IProjectRepository } from "../repositories/IProjectRepository";
import { ITaskRepository } from "../repositories/ITaskRepository";
import { IUserRepository } from "../repositories/IUserRepository";
import { TaskAllocationStrategyFactory, AllocationStrategyName } from "../patterns/strategy/TaskAllocationStrategyFactory";
import { NotificationService } from "./NotificationService";

export class TaskService {
  public constructor(
    private readonly projects: IProjectRepository,
    private readonly tasks: ITaskRepository,
    private readonly users: IUserRepository,
    private readonly notifier: NotificationService
  ) {}

  public async createTask(input: {
    projectId: string;
    title: string;
    description: string;
    priority: Priority;
    deadline?: string | null;
  }): Promise<Task> {
    const project = await this.projects.getById(input.projectId);
    if (!project) throw new Error("Project not found");

    const task = new Task(
      uuid(),
      input.projectId,
      input.title,
      input.description,
      input.priority,
      input.deadline ? new Date(input.deadline) : null,
      "OPEN"
    );

    project.addTask(task);
    await this.tasks.save(task);
    await this.projects.save(project);

    return task;
  }

  public async assignTask(input: {
    taskId: string;
    candidateUserIds: string[];
    strategy: AllocationStrategyName;
    preferredAssigneeId?: string;
  }): Promise<Task> {
    const task = await this.tasks.getById(input.taskId);
    if (!task) throw new Error("Task not found");

    const candidates = (await Promise.all(input.candidateUserIds.map(id => this.users.getById(id))))
      .filter((u): u is NonNullable<typeof u> => Boolean(u));

    const strategy = TaskAllocationStrategyFactory.create(input.strategy, {
      getLoad: (userId: string) => {
        // This is synchronous by design for the strategy; we provide a cached load below:
        // Load is computed externally in this service before strategy execution.
        return 0;
      }
    });

    // Compute load map (tasks by assignee) once
    const loadByUser = new Map<string, number>();
    for (const u of candidates) {
      const userTasks = await this.tasks.listByAssignee(u.id);
      loadByUser.set(u.id, userTasks.length);
    }

    // Recreate strategy with proper getLoad (cleaner than mixing async inside strategy)
    const strategy2 = TaskAllocationStrategyFactory.create(input.strategy, {
      getLoad: (userId: string) => loadByUser.get(userId) ?? 0
    });

    const chosen = strategy2.assign(task, candidates, input.preferredAssigneeId);
    task.assignTo(chosen.id);

    await this.tasks.save(task);
    await this.notifier.notifyUser(chosen.id, `You have been assigned task: ${task.title}`);

    return task;
  }

  public async changeStatus(taskId: string, to: TaskStateName): Promise<Task> {
    const task = await this.tasks.getById(taskId);
    if (!task) throw new Error("Task not found");

    task.changeStatus(to);
    await this.tasks.save(task);

    const assignee = task.getAssigneeId();
    if (assignee) {
      await this.notifier.notifyUser(assignee, `Task "${task.title}" moved to ${to}`);
    }

    return task;
  }

  public async addComment(taskId: string, authorId: string, text: string): Promise<Task> {
    const task = await this.tasks.getById(taskId);
    if (!task) throw new Error("Task not found");

    const { Comment } = await import("../domain/Comment"); // avoid circular dependencies in some TS setups
    task.addComment(new Comment(uuid(), authorId, text));

    await this.tasks.save(task);
    return task;
  }

  public async addAttachment(taskId: string, uploadedBy: string, fileName: string, url: string): Promise<Task> {
    const task = await this.tasks.getById(taskId);
    if (!task) throw new Error("Task not found");

    const { Attachment } = await import("../domain/Attachment");
    task.addAttachment(new Attachment(uuid(), fileName, url, uploadedBy));

    await this.tasks.save(task);
    return task;
  }

  public async getTask(id: string): Promise<Task> {
    const task = await this.tasks.getById(id);
    if (!task) throw new Error("Task not found");
    return task;
  }
}
