import { Attachment } from "./Attachment";
import { Comment } from "./Comment";
import { TaskState, TaskStateName } from "./states/TaskState";
import { TaskStateFactory } from "../patterns/factory/TaskStateFactory";

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export class Task {
  private comments: Comment[] = [];
  private attachments: Attachment[] = [];
  private assigneeId: string | null = null;
  private state: TaskState;

  public constructor(
    public readonly id: string,
    public readonly projectId: string,
    public title: string,
    public description: string,
    public priority: Priority,
    public deadline: Date | null = null,
    initialState: TaskStateName = "OPEN"
  ) {
    this.state = TaskStateFactory.create(initialState);
  }

  // Encapsulation: expose read-only views
  public getCurrentState(): TaskStateName {
    return this.state.name;
  }

  public getAssigneeId(): string | null {
    return this.assigneeId;
  }

  public getComments(): readonly Comment[] {
    return this.comments;
  }

  public getAttachments(): readonly Attachment[] {
    return this.attachments;
  }

  // State Pattern behavior: validate transitions
  public changeStatus(to: TaskStateName): void {
    if (!this.state.canTransitionTo(to)) {
      throw new Error(`Invalid transition: ${this.state.name} -> ${to}`);
    }
    this.state = TaskStateFactory.create(to);
  }

  public assignTo(userId: string): void {
    this.assigneeId = userId;
  }

  public addComment(comment: Comment): void {
    this.comments.push(comment);
  }

  public addAttachment(att: Attachment): void {
    this.attachments.push(att);
  }
}
