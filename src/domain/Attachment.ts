export class Attachment {
  public constructor(
    public readonly id: string,
    public readonly fileName: string,
    public readonly url: string,
    public readonly uploadedBy: string,
    public readonly createdAt: Date = new Date()
  ) {}
}
