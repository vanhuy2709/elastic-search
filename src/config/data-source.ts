import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config({ path: ".env.development" });

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "secret",
  database: process.env.DB_NAME || "express_app",
  synchronize: true, // auto tạo table, dev mode
  logging: false,
  entities: [__dirname + "/entities/*.ts"],
  migrations: [],
  subscribers: [],
});
