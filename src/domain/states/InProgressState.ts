import { TaskState, TaskStateName } from "./TaskState";

export class InProgressState implements TaskState {
  public readonly name: TaskStateName = "IN_PROGRESS";
  public canTransitionTo(target: TaskStateName): boolean {
    return target === "REVIEW" || target === "OPEN";
  }
}
