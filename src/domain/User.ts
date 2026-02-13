import { Role } from "./Role";

export class User {
  public constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public role: Role
  ) {}
}
