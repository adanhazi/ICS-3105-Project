export class ConfigManager {
  private static instance: ConfigManager | null = null;
  private readonly settings: Map<string, string>;

  private constructor() {
    this.settings = new Map<string, string>();
    // Defaults
    this.settings.set("PORT", process.env.PORT ?? "3000");
    this.settings.set("NOTIFICATION_CHANNEL", process.env.NOTIFICATION_CHANNEL ?? "IN_APP");
  }

  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) ConfigManager.instance = new ConfigManager();
    return ConfigManager.instance;
  }

  public get(key: string): string | undefined {
    return this.settings.get(key);
  }

  public set(key: string, value: string): void {
    this.settings.set(key, value);
  }
}
