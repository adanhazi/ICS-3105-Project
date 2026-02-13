import { TaskAllocationStrategy } from "./TaskAllocationStrategy";
import { Task } from "../../domain/Task";
import { User } from "../../domain/User";

export class ManualAllocationStrategy implements TaskAllocationStrategy {
  assign(task: Task, candidates: User[], preferredAssigneeId?: string): User {
    if (!preferredAssigneeId) throw new Error("preferredAssigneeId is required for MANUAL strategy");
    const user = candidates.find(u => u.id === preferredAssigneeId);
    if (!user) throw new Error("Assignee not found among candidates");
    return user;
  }
}
