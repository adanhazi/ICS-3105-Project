import { Command } from "./Command";
import { Task } from "../../domain/Task";
import { TaskService } from "../../services/TaskService";
import { TaskStateName } from "../../domain/states/TaskState";

export class ChangeTaskStatusCommand implements Command<Task> {
  public constructor(
    private readonly service: TaskService,
    private readonly input: { taskId: string; to: TaskStateName }
  ) {}

  execute(): Promise<Task> {
    return this.service.changeStatus(this.input.taskId, this.input.to);
  }
}
