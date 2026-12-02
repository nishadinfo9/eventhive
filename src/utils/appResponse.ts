export class AppResponse {
  public readonly success: boolean = true;
  constructor(
    public message: string,
    public data?: unknown,
  ) {}
}
