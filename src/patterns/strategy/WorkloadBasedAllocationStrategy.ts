import { TaskAllocationStrategy } from "./TaskAllocationStrategy";
import { Task } from "../../domain/Task";
import { User } from "../../domain/User";

export class WorkloadBasedAllocationStrategy implements TaskAllocationStrategy {
  private readonly getLoad: (userId: string) => number;

  public constructor(getLoad: (userId: string) => number) {
    this.getLoad = getLoad;
  }

  assign(task: Task, candidates: User[]): User {
    if (candidates.length === 0) throw new Error("No candidates available");
    return candidates
      .map(u => ({ u, load: this.getLoad(u.id) }))
      .sort((a, b) => a.load - b.load)[0].u;
  }
}
