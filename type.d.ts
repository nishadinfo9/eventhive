import type { JWTPayload } from "./src/modules/auth/auth.type";

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload
    }
  }
}

export {};