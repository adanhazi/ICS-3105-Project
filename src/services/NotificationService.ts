import { IUserRepository } from "../repositories/IUserRepository";
import { NotifierFactory, NotificationChannel } from "../patterns/factory/NotifierFactory";
import { ConfigManager } from "../config/ConfigManager";

export class NotificationService {
  private readonly channel: NotificationChannel;

  public constructor(private readonly users: IUserRepository) {
    const config = ConfigManager.getInstance();
    this.channel = (config.get("NOTIFICATION_CHANNEL") ?? "IN_APP") as NotificationChannel;
  }

  public async notifyUser(userId: string, message: string): Promise<void> {
    const user = await this.users.getById(userId);
    if (!user) return;

    const notifier = NotifierFactory.create(this.channel);
    await notifier.send(user, message);
  }
}
