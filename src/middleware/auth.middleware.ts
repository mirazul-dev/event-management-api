import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { pool } from "../config/db";
import config from "../config/env";
import type { Role } from "../types/role";
import sendResponse from "../utils/sendResponse";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authorization = req.headers.authorization;

      const token = authorization?.startsWith("Bearer ")
        ? authorization.split(" ")[1]
        : authorization;

      if (!token) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "UnAuthorized Access!!",
        });
      }

      const decode = jwt.verify(token, config.jwt_secret) as JwtPayload;

      const user = await pool.query(
        `
      SELECT * FROM users WHERE email=$1
      `,
        [decode.email],
      );

      if (user.rowCount === 0) {
        return sendResponse(res, {
          statusCode: 404,
          success: false,
          message: "User Not Found!!",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "UnAuthorized Access!!",
        });
      }

      req.user = decode;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
