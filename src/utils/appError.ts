export class AppError extends Error {
  constructor(
    public statusCode: number,
    public success: boolean,
    message: string,
    public error?: unknown,
  ) {
    super(message);
    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}
