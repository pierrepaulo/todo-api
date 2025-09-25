import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import helmet from "helmet";
import cors from "cors";
import { router as api } from "./routes/api";
import { assertDb, sequelize } from "./instances/db";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api", api);

app.use((_req, res, _next) => {
  res.status(404).json({ error: "Not Found" });
});

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }
  const status = err.statusCode ?? 500;
  res.status(status).json({
    error: err.message ?? "Internal Server Error",
  });
});

const PORT = Number(process.env.PORT ?? 4000);

(async () => {
  try {
    await assertDb();
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error("Failed to start server", e);
    process.exit(1);
  }
})();
