import { Request, Response, NextFunction } from "express";
import { Logger } from "../../common/Logger";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  Logger.getInstance().error(err?.message ?? "Unknown error");
  const msg = err?.message ?? "Server error";
  const status = msg.startsWith("Forbidden") ? 403 : msg.includes("not found") ? 404 : 400;
  res.status(status).json({ error: msg });
}
