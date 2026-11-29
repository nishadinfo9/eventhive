import jwt from "jsonwebtoken";
import config from "../config/env";
import type { JWTPayload } from "../modules/auth/auth.type";
import { AppError } from "./appError";
import type { StringValue } from "ms";

export const generateToken = (payload: JWTPayload) => {
  return jwt.sign(payload, config.jwt_secret, {
    expiresIn: config.jwt_expires_in as StringValue,
  });
};

export const verifyToken = (token: string): JWTPayload => {
  const verify = jwt.verify(token, config.jwt_secret);
  if (typeof verify === "string") {
    throw new AppError(401, false, "Invalid token");
  }

  const { id, role } = verify;
  return { id, role } as JWTPayload;
};
