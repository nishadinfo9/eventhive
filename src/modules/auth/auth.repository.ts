import pool from "../../config/db";
import type { Auth } from "./auth.type";

const findByEmail = async (email: string) => {
  return (await pool.query(`SELECT * FROM users WHERE email = $1`, [email]))
    .rows[0];
};

const createNewUser = async (payload: Auth) => {
  const result = await pool.query(
    `
        INSERT INTO users(name, email, password)
        VALUES($1, $2, $3)
        RETURNING id, name, email, role, created_at, updated_at
        `,
    [payload.name, payload.email, payload.password],
  );
  return result.rows[0];
};

export const authRepository = {
  findByEmail,
  createNewUser,
};
