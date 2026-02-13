export type TaskStateName = "OPEN" | "IN_PROGRESS" | "REVIEW" | "CLOSED";

export interface TaskState {
  readonly name: TaskStateName;
  canTransitionTo(target: TaskStateName): boolean;
}
