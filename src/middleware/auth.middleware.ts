import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";
import { verifyToken } from "../utils/token";

export const vefiryJWT = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  let token = null;
  if (header) {
    token = header?.split(" ")[1];
  }

  if (!token) throw new AppError(401, false, "invalid token");

  const decoded = verifyToken(token);
  req.user = decoded;
  next();
};
