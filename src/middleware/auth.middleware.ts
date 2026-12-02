import type { NextFunction, Request, Response } from "express";
import jwt, { TokenExpiredError, type JwtPayload } from "jsonwebtoken";
import { pool } from "../config/db";
import config from "../config/env";
import type { Role } from "../types/role";
import AppError from "../utils/AppError";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authorization = req.headers.authorization;

      const token = authorization?.startsWith("Bearer ")
        ? authorization.split(" ")[1]
        : authorization;

      if (!token) {
        throw new AppError(401, "Unauthorized Access!");
      }

      const decode = jwt.verify(token, config.jwt_secret) as JwtPayload;

      const user = await pool.query(
        `
      SELECT * FROM users WHERE id=$1
      `,
        [decode.id],
      );

      if (user.rowCount === 0) {
        throw new AppError(401, "User not found!");
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        throw new AppError(403, "Forbidden Access!");
      }

      req.user = decode;

      next();
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        return next(new AppError(401, "Token Expired!"));
      }

      if (error instanceof jwt.JsonWebTokenError) {
        return next(new AppError(401, "Invalid Token!"));
      }
      next(error);
    }
  };
};

export default auth;
