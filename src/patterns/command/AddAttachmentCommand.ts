import { Command } from "./Command";
import { Task } from "../../domain/Task";
import { TaskService } from "../../services/TaskService";

export class AddAttachmentCommand implements Command<Task> {
  public constructor(
    private readonly service: TaskService,
    private readonly input: { taskId: string; uploadedBy: string; fileName: string; url: string }
  ) {}

  execute(): Promise<Task> {
    return this.service.addAttachment(
      this.input.taskId,
      this.input.uploadedBy,
      this.input.fileName,
      this.input.url
    );
  }
}
