export class AppError extends Error {
  public readonly success: boolean = false;
  constructor(
    public statusCode: number,
    message: string,
    public error?: unknown,
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}
