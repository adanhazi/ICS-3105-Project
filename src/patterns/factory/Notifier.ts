import { User } from "../../domain/User";

export interface Notifier {
  send(to: User, message: string): Promise<void>;
}
