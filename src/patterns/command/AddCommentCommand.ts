import { Command } from "./Command";
import { Task } from "../../domain/Task";
import { TaskService } from "../../services/TaskService";

export class AddCommentCommand implements Command<Task> {
  public constructor(
    private readonly service: TaskService,
    private readonly input: { taskId: string; authorId: string; text: string }
  ) {}

  execute(): Promise<Task> {
    return this.service.addComment(this.input.taskId, this.input.authorId, this.input.text);
  }
}
