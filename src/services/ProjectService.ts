import { v4 as uuid } from "uuid";
import { Project } from "../domain/Project";
import { IProjectRepository } from "../repositories/IProjectRepository";

export class ProjectService {
  public constructor(private readonly projects: IProjectRepository) {}

  public async createProject(input: { name: string; description: string; createdBy: string }): Promise<Project> {
    const project = new Project(uuid(), input.name, input.description, input.createdBy);
    await this.projects.save(project);
    return project;
  }

  public async getProject(id: string): Promise<Project> {
    const project = await this.projects.getById(id);
    if (!project) throw new Error("Project not found");
    return project;
  }

  public async listProjects(): Promise<Project[]> {
    return this.projects.list();
  }
}
