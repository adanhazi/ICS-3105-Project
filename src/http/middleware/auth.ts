import { Request, Response, NextFunction } from "express";
import { IUserRepository } from "../../repositories/IUserRepository";
import { User } from "../../domain/User";

export interface AuthedRequest extends Request {
  user?: User;
}

export function authMiddleware(users: IUserRepository) {
  return async (req: AuthedRequest, res: Response, next: NextFunction) => {
    try {
      const userId = String(req.header("x-user-id") ?? "");
      if (!userId) return res.status(401).json({ error: "Missing x-user-id header" });

      const user = await users.getById(userId);
      if (!user) return res.status(401).json({ error: "Invalid user" });

      req.user = user;
      next();
    } catch (e: any) {
      res.status(500).json({ error: e?.message ?? "Auth error" });
    }
  };
}
