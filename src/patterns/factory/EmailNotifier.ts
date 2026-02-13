import { Notifier } from "./Notifier";
import { User } from "../../domain/User";
import { Logger } from "../../common/Logger";

export class EmailNotifier implements Notifier {
  private log = Logger.getInstance();

  async send(to: User, message: string): Promise<void> {
    // In production you’d integrate SMTP/SendGrid/etc.
    this.log.info(`Email to ${to.email}: ${message}`);
  }
}
