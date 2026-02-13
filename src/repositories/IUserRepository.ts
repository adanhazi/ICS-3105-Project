import { User } from "../domain/User";

export interface IUserRepository {
  getById(id: string): Promise<User | null>;
  list(): Promise<User[]>;
  save(user: User): Promise<void>;
}
