import fs from "fs";
import path from "path";
import { Pool } from "pg";
import config from "./env";

export const pool = new Pool({
  connectionString: config.database_url,
});

export const initDB = async () => {
  try {
    const file_path = path.join(process.cwd(), "schema.sql");

    const sql = await fs.promises.readFile(file_path, "utf-8");

    await pool.query(sql);

    console.log("Database tables created successfully!");
  } catch (error) {
    console.log("Database initialization failed:", error);
  }
};
