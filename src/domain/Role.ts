export type RoleName = "ADMIN" | "PROJECT_MANAGER" | "TEAM_MEMBER";

export class Role {
  public constructor(public readonly name: RoleName) {}
}
