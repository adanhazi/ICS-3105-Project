import { Task } from "./Task";

export class Project {
  private tasks: Task[] = [];

  public constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public readonly createdBy: string,
    public readonly createdAt: Date = new Date()
  ) {}

  // Composition: Project "has many" Tasks
  public addTask(task: Task): void {
    this.tasks.push(task);
  }

  public getTasks(): readonly Task[] {
    return this.tasks;
  }
}
