import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config/env";
import AppError from "../../utils/AppError";
import type { IAuth } from "./auth.interface";
import { authRepository } from "./auth.repository";

const register_user = async (payLoad: IAuth) => {
  const { name, email, password, role } = payLoad;

  const existingUser = await authRepository.find_user_by_email(email);

  if (existingUser) {
    throw new AppError(409, "Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await authRepository.createUserIntoDB({
    name,
    email,
    password: hashedPassword,
    role,
  });

  return user;
};

const login_user = async (payLoad: IAuth) => {
  const { email: client_email, password: client_password } = payLoad;

  const user =
    await authRepository.find_user_by_email_with_password(client_email);

  if (!user) {
    throw new AppError(401, "invalid email or password");
  }

  const { id, name, email, role, password } = user;

  const matchedPassword = await bcrypt.compare(client_password, password);
  if (!matchedPassword) {
    throw new AppError(401, "invalid email or password");
  }

  const { password: _, ...safeUser } = user;

  const jwtPayLoad = { id, name, email, role };

  const token = jwt.sign(jwtPayLoad, config.jwt_secret, {
    expiresIn: config.jwt_expires_in,
  });

  return { token, user: safeUser };
};

export const authService = {
  register_user,
  login_user,
};
