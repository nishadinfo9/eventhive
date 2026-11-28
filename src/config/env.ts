import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

const config = {
  port: process.env.PORT!,
  uri: process.env.DATABASE_URL!,
  jwt_secret: process.env.JWT_SECRET!,
  jwt_expires_in: process.env.JWT_EXPIRES_IN!,
};
export default config;
