export type Role = "ADMIN" | "CUSTOMER";

export class User {
  constructor(
    public id: number | string,
    public username: string,
    public email: string,
    public role: Role
  ) {}
}
