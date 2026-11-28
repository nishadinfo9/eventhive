import bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { StringValue } from "ms";
import type { Auth } from "./auth.type";
import config from "../../config/env";
import { AppError } from "../../utils/appError";
import { formatValidationError } from "../../utils/validationError";
import { authRepository } from "./auth.repository";
import { loginSchema, registerSchema } from "./auth.validation";

const createUser = async (payload: Auth) => {
  const result = registerSchema.safeParse(payload);

  if (!result.success) {
    throw new AppError(
      400,
      false,
      "Validation failed",
      formatValidationError(result.error),
    );
  }

  const user = await authRepository.findByEmail(result.data.email);

  if (user) {
    throw new AppError(401, false, "email already registered");
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const newUser = await authRepository.createNewUser({
    ...result.data,
    password: hashedPassword,
  });
  return newUser;
};

const login = async (payload: Omit<Auth, "name">) => {
  const result = loginSchema.safeParse(payload);

  if (!result.success) {
    throw new AppError(
      401,
      false,
      "invalid email or password",
      formatValidationError(result.error),
    );
  }

  const user = await authRepository.findByEmail(payload.email);

  if (!user) {
    throw new AppError(401, false, "user does not exist");
  }

  const isPasswordMatched = await bcrypt.compare(
    payload.password,
    user.password,
  );

  if (!isPasswordMatched) {
    throw new AppError(401, false, "password not matched");
  }

  const token = generateToken({ id: user.id, role: user.role });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const authService = { createUser, login };

const generateToken = (payload: JwtPayload) => {
  return jwt.sign(payload, config.jwt_secret, {
    expiresIn: config.jwt_expires_in as StringValue,
  });
};

const verifyToken = (token: string) => {
  return jwt.verify(token, config.jwt_secret);
};
