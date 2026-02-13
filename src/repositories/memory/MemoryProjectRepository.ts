import { IProjectRepository } from "../IProjectRepository";
import { Project } from "../../domain/Project";

export class MemoryProjectRepository implements IProjectRepository {
  private items = new Map<string, Project>();

  async getById(id: string): Promise<Project | null> {
    return this.items.get(id) ?? null;
  }

  async save(project: Project): Promise<void> {
    this.items.set(project.id, project);
  }

  async list(): Promise<Project[]> {
    return [...this.items.values()];
  }
}
