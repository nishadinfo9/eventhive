import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/env";

export const generateToken = (payload: JwtPayload) => {
  return jwt.sign(payload, config.jwt_secret as string, {
    expiresIn: "1d",
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.jwt_secret as string);
};
