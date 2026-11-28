export class AppResponse {
  constructor(
    public success: boolean,
    public message: string,
    public data?: unknown,
  ) {}
}
