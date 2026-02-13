import { Notifier } from "./Notifier";
import { EmailNotifier } from "./EmailNotifier";
import { SmsNotifier } from "./SmsNotifier";
import { InAppNotifier } from "./InAppNotifier";

export type NotificationChannel = "EMAIL" | "SMS" | "IN_APP";

export class NotifierFactory {
  public static create(channel: NotificationChannel): Notifier {
    switch (channel) {
      case "EMAIL":
        return new EmailNotifier();
      case "SMS":
        return new SmsNotifier();
      case "IN_APP":
        return new InAppNotifier();
      default: {
        const _exhaustive: never = channel;
        return _exhaustive;
      }
    }
  }
}
