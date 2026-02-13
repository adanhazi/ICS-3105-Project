import { Task } from "../domain/Task";

export interface ITaskRepository {
  getById(id: string): Promise<Task | null>;
  listByProject(projectId: string): Promise<Task[]>;
  listByAssignee(assigneeId: string): Promise<Task[]>;
  save(task: Task): Promise<void>;
}
