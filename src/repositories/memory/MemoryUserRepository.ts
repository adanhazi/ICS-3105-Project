import { IUserRepository } from "../IUserRepository";
import { User } from "../../domain/User";

export class MemoryUserRepository implements IUserRepository {
  private items = new Map<string, User>();

  async getById(id: string): Promise<User | null> {
    return this.items.get(id) ?? null;
  }

  async list(): Promise<User[]> {
    return [...this.items.values()];
  }

  async save(user: User): Promise<void> {
    this.items.set(user.id, user);
  }
}
