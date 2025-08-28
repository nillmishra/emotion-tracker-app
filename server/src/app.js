import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import "./db/index.js";
import routes from "./api/routes/index.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: (process.env.CORS_ORIGIN || "").split(",") || true, credentials: true }));
app.use(compression());
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(rateLimit({ windowMs: 60_000, max: 100 }));

app.get("/api/health", (_req, res) => res.json({ ok: true, ts: Date.now() }));
app.use("/api", routes);

// 404
app.use((_req, res) => res.status(404).json({ error: "Not Found" }));

// error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server Error" });
});

export default app;