import { RoleName } from "../domain/Role";

export class AccessControl {
  static requireRole(userRole: RoleName, allowed: RoleName[]): void {
    if (!allowed.includes(userRole)) {
      throw new Error("Forbidden: insufficient permissions");
    }
  }
}
