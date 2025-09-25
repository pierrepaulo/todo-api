"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
exports.assertDb = assertDb;
// src/db.ts
require("dotenv/config"); // opcional, só se você usa .env
const sequelize_1 = require("sequelize");
exports.sequelize = new sequelize_1.Sequelize(process.env.PG_DB || "node_todo", process.env.PG_USER || "postgres", process.env.PG_PASSWORD || "1234", {
    host: process.env.PG_HOST || "localhost",
    port: Number(process.env.PG_PORT || 5432),
    dialect: "postgres",
    logging: false,
});
async function assertDb() {
    await exports.sequelize.authenticate(); // lança erro se falhar
    console.log("✅ Conectado ao PostgreSQL");
}
