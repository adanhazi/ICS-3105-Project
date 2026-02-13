import { TaskState, TaskStateName } from "./TaskState";

export class ReviewState implements TaskState {
  public readonly name: TaskStateName = "REVIEW";
  public canTransitionTo(target: TaskStateName): boolean {
    return target === "CLOSED" || target === "IN_PROGRESS";
  }
}
