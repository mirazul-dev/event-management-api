import { pool } from "../../config/db";
import type { IAuth } from "./auth.interface";

const createUserIntoDB = async (payLoad: IAuth) => {
  const { name, email, password, role } = payLoad;

  const result = await pool.query(
    `
    INSERT INTO users(name,email,password,role)
    VALUES($1,$2,$3,COALESCE($4, 'attendee'))
    RETURNING id, name, email, role, created_at, updated_at
    `,
    [name, email, password, role],
  );
  return result.rows[0];
};

const find_user_by_email = async (email: string) => {
  console.log("query in the db");
  const result = await pool.query(
    `
  SELECT id, name, email, role, created_at, updated_at FROM users WHERE email=$1
  `,
    [email],
  );
  return result.rows[0] ?? null;
};

const find_user_by_email_with_password = async (email: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);

  return result.rows[0] ?? null;
};

export const authRepository = {
  createUserIntoDB,
  find_user_by_email,
  find_user_by_email_with_password,
};
