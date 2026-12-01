import type { NextFunction, Request, RequestHandler, Response } from "express";
import { AppError } from "../utils/appError";
import { verifyToken } from "../utils/token";
import type { JwtPayload } from "jsonwebtoken";

export const verifyJWT: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  let token = null;
  if (header) {
    token = header?.split(" ")[1];
  }

  if (!token) throw new AppError(401, false, "invalid token");

  const decoded = verifyToken(token);
  req.user = decoded as JwtPayload;
  next();
};
