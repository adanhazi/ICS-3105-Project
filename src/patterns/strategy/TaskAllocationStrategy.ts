import { Task } from "../../domain/Task";
import { User } from "../../domain/User";

export interface TaskAllocationStrategy {
  assign(task: Task, candidates: User[], preferredAssigneeId?: string): User;
}
