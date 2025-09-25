import "dotenv/config";
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  process.env.PG_DB || "node_todo",
  process.env.PG_USER || "postgres",
  process.env.PG_PASSWORD || "1234",
  {
    host: process.env.PG_HOST || "localhost",
    port: Number(process.env.PG_PORT || 5432),
    dialect: "postgres",
    logging: false,
  }
);

export async function assertDb() {
  await sequelize.authenticate();
  console.log("Conectado ao PostgreSQL");
}
