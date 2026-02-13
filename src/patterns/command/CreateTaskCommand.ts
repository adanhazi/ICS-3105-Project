import { Command } from "./Command";
import { Task } from "../../domain/Task";
import { TaskService } from "../../services/TaskService";

export class CreateTaskCommand implements Command<Task> {
  public constructor(
    private readonly service: TaskService,
    private readonly input: { projectId: string; title: string; description: string; priority: any; deadline?: string | null }
  ) {}

  execute(): Promise<Task> {
    return this.service.createTask(this.input);
  }
}
