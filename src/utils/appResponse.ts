export class AppResponse {
  public readonly success: boolean;
  public message: string;
  public data?: unknown;

  constructor(message: string, data?: unknown) {
    this.success = true;
    this.message = message;
    this.data = data;
  }
}