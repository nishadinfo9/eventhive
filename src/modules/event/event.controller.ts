import type { NextFunction, Request, Response } from "express";

const createEvent = (req: Request, res: Response, next: NextFunction) => {
  console.log({a:req.user});
  return true
};

export const eventController = {
  createEvent,
};
