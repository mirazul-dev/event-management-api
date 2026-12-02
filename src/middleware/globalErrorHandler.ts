import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import AppError from "../utils/AppError";
import sendResponse from "../utils/sendResponse";

const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  if (err instanceof ZodError) {
    return sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Validation Error",
      error: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (err instanceof AppError) {
    return sendResponse(res, {
      statusCode: err.statusCode,
      success: false,
      message: err.message,
      ...(err.errors !== undefined && { error: err.errors }),
    });
  }

  return sendResponse(res, {
    statusCode: 500,
    success: false,
    message: err.message,
  });
};

export default globalErrorHandler;
