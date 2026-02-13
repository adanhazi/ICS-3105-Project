import { TaskState, TaskStateName } from "./TaskState";

export class OpenState implements TaskState {
  public readonly name: TaskStateName = "OPEN";
  public canTransitionTo(target: TaskStateName): boolean {
    return target === "IN_PROGRESS";
  }
}
