import { buildApp } from "./app";
import { ConfigManager } from "./config/ConfigManager";
import { Logger } from "./common/Logger";

async function main() {
  const app = await buildApp();
  const config = ConfigManager.getInstance();
  const port = Number(config.get("PORT") ?? "3000");

  app.listen(port, () => {
    Logger.getInstance().info(`Server running on http://localhost:${port}`);
  });
}

main().catch((e) => {
  Logger.getInstance().error(e?.message ?? "Startup error");
  process.exit(1);
});
