import { TaskState, TaskStateName } from "../../domain/states/TaskState";
import { OpenState } from "../../domain/states/OpenState";
import { InProgressState } from "../../domain/states/InProgressState";
import { ReviewState } from "../../domain/states/ReviewState";
import { ClosedState } from "../../domain/states/ClosedState";

export class TaskStateFactory {
  public static create(name: TaskStateName): TaskState {
    switch (name) {
      case "OPEN":
        return new OpenState();
      case "IN_PROGRESS":
        return new InProgressState();
      case "REVIEW":
        return new ReviewState();
      case "CLOSED":
        return new ClosedState();
      default: {
        const _exhaustive: never = name;
        return _exhaustive;
      }
    }
  }
}
