import { TaskState, TaskStateName } from "./TaskState";

export class ClosedState implements TaskState {
  public readonly name: TaskStateName = "CLOSED";
  public canTransitionTo(target: TaskStateName): boolean {
    return false; // terminal state in this MVP
  }
}
