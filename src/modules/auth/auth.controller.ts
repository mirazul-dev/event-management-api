import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";

const registerUser = async (req: Request, res: Response) => {
  const { body } = res.locals.validatedData;

  const result = await authService.register_user(body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User registered successfully",
    data: result,
  });
};

const loginUser = async (req: Request, res: Response) => {
  const { body } = res.locals.validatedData;

  const result = await authService.login_user(body);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Login successful",
    data: result,
  });
};

export const authController = {
  registerUser,
  loginUser,
};
