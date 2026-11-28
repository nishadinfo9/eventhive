import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { AppResponse } from "../../utils/appResponse";
import { AppError } from "../../utils/appError";

const registerUser = async (req: Request, res: Response) => {
  try {
    const user = await authService.createUser(req.body);
    return res
      .status(201)
      .json(new AppResponse(true, "User registered successfully", user));
  } catch (error) {
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};
const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.login(req.body);
    return res.status(200).json(new AppResponse(true, 'Login successful', result));
  } catch (error) {
    if (error instanceof Error) {
      throw new AppError(500, false, error.message);
    }
  }
};

export const authControllers = {
  registerUser,
  loginUser,
};
