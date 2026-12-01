import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";
import sendResponse from "../utils/sendResponse";

const validateRequest = <T extends z.ZodType>(schema: T) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        fields: issue.path.join("."),
        message: issue.message,
      }));

      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "Validation failed",
        error: errors,
      });
    }

    res.locals.validatedData = result.data;

    next();
  };
};

export default validateRequest;
