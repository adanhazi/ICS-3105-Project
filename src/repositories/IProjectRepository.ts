import { Project } from "../domain/Project";

export interface IProjectRepository {
  getById(id: string): Promise<Project | null>;
  save(project: Project): Promise<void>;
  list(): Promise<Project[]>;
}
