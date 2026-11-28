import { Pool } from "pg";
import config from "./env";

const pool = new Pool({
  connectionString: config.uri,
});

export const initDB = async () => {
  try {
    await pool.query(`
            DO $$
      BEGIN
        CREATE TYPE user_role AS ENUM ('attendee', 'organizer');
      EXCEPTION
        WHEN duplicate_object THEN NULL;
      END $$;

      CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role user_role NOT NULL DEFAULT 'attendee',
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
      );
      `);
    console.log("Database connected!");
  } catch (error) {
    console.error("Database initialization failed:", error);
    throw error;
  }
};

export default pool;
