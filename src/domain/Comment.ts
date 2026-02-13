export class Comment {
  public constructor(
    public readonly id: string,
    public readonly authorId: string,
    public readonly text: string,
    public readonly createdAt: Date = new Date()
  ) {}
}
