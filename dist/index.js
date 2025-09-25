"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config"); // requer "dotenv" instalado para ler .env em dev
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const api_1 = require("./routes/api");
const db_1 = require("./instances/db");
const app = (0, express_1.default)();
// Middlewares básicos
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Healthcheck
app.get("/health", (_req, res) => res.json({ status: "ok" }));
// API
app.use("/api", api_1.router);
// 404
app.use((_req, res, _next) => {
    res.status(404).json({ error: "Not Found" });
});
// Error handler central
app.use((err, _req, res, _next) => {
    if (process.env.NODE_ENV !== "production") {
        // log detalhado apenas em dev
        // eslint-disable-next-line no-console
        console.error(err);
    }
    const status = err.statusCode ?? 500;
    res.status(status).json({
        error: err.message ?? "Internal Server Error",
    });
});
const PORT = Number(process.env.PORT ?? 4000);
// bootstrap
(async () => {
    try {
        await (0, db_1.assertDb)();
        // Em produção prefira migrations; sync é útil em dev
        await db_1.sequelize.sync();
        app.listen(PORT, () => {
            // eslint-disable-next-line no-console
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    }
    catch (e) {
        // eslint-disable-next-line no-console
        console.error("Failed to start server", e);
        process.exit(1);
    }
})();
