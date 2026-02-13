import { Notifier } from "./Notifier";
import { User } from "../../domain/User";
import { Logger } from "../../common/Logger";

export class SmsNotifier implements Notifier {
  private log = Logger.getInstance();

  async send(to: User, message: string): Promise<void> {
    // In production you’d integrate an SMS provider
    this.log.info(`SMS to ${to.name}: ${message}`);
  }
}
