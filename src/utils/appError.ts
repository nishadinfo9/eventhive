export class AppError extends Error {
  public readonly success: boolean;
  public statusCode: number;
  public error?: unknown;

  constructor(statusCode: number, message: string, error?: unknown) {
    super(message);

    this.success = false;
    this.statusCode = statusCode;
    this.error = error;

    this.name = "AppError";
    Error.captureStackTrace(this, this.constructor);
  }
}
