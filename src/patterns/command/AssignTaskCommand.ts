import { Command } from "./Command";
import { Task } from "../../domain/Task";
import { TaskService } from "../../services/TaskService";
import { AllocationStrategyName } from "../strategy/TaskAllocationStrategyFactory";

export class AssignTaskCommand implements Command<Task> {
  public constructor(
    private readonly service: TaskService,
    private readonly input: {
      taskId: string;
      candidateUserIds: string[];
      strategy: AllocationStrategyName;
      preferredAssigneeId?: string;
    }
  ) {}

  execute(): Promise<Task> {
    return this.service.assignTask(this.input);
  }
}
