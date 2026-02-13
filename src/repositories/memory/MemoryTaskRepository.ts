import { ITaskRepository } from "../ITaskRepository";
import { Task } from "../../domain/Task";

export class MemoryTaskRepository implements ITaskRepository {
  private items = new Map<string, Task>();

  async getById(id: string): Promise<Task | null> {
    return this.items.get(id) ?? null;
  }

  async listByProject(projectId: string): Promise<Task[]> {
    return [...this.items.values()].filter(t => t.projectId === projectId);
  }

  async listByAssignee(assigneeId: string): Promise<Task[]> {
    return [...this.items.values()].filter(t => t.getAssigneeId() === assigneeId);
  }

  async save(task: Task): Promise<void> {
    this.items.set(task.id, task);
  }
}
