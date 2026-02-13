import { Command } from "./Command";
import { Project } from "../../domain/Project";
import { ProjectService } from "../../services/ProjectService";

export class CreateProjectCommand implements Command<Project> {
  public constructor(
    private readonly service: ProjectService,
    private readonly input: { name: string; description: string; createdBy: string }
  ) {}

  execute(): Promise<Project> {
    return this.service.createProject(this.input);
  }
}
