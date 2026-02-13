export class Logger {
  private static instance: Logger | null = null;

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) Logger.instance = new Logger();
    return Logger.instance;
  }

  public info(msg: string): void {
    // Keep logger simple; in production you’d add levels, transports, etc.
    console.log(`[INFO] ${new Date().toISOString()} - ${msg}`);
  }

  public warn(msg: string): void {
    console.warn(`[WARN] ${new Date().toISOString()} - ${msg}`);
  }

  public error(msg: string): void {
    console.error(`[ERROR] ${new Date().toISOString()} - ${msg}`);
  }
}
