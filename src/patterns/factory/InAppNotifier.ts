import { Notifier } from "./Notifier";
import { User } from "../../domain/User";
import { Logger } from "../../common/Logger";

export class InAppNotifier implements Notifier {
  private log = Logger.getInstance();

  async send(to: User, message: string): Promise<void> {
    // In production, you’d persist notifications + show in UI
    this.log.info(`In-app notification to ${to.name}: ${message}`);
  }
}
