
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import { env } from "./config/env";
import plantRoutes from "./routes/plant.routes";
import voiceRoutes from "./routes/voice.routes";
import { errorMiddleware } from "./middleware/error.middleware";
import adviceRoutes from "./routes/advice.routes";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        !env.IS_PRODUCTION ||
        allowedOrigins.includes(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "KisanMitra API is running.",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api", apiLimiter);

app.use("/api/plant", plantRoutes);
app.use("/api/voice", voiceRoutes);
app.use("/api/advice", adviceRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found.",
  });
});

app.use(errorMiddleware);

const server = app.listen(env.PORT, "0.0.0.0", () => {
  console.log("-----------------------------------");
  console.log(" KisanMitra Backend Started");
  console.log("-----------------------------------");
  console.log(`Server: http://localhost:${env.PORT}`);
  console.log(`Health: http://localhost:${env.PORT}/health`);
  console.log(`Plant API: /api/plant/diagnose`);
  console.log(`Voice API: /api/voice/chat`);
  console.log("-----------------------------------");
});

const shutdown = (signal: string) => {
  console.log(`${signal} received. Closing server...`);

  server.close(() => {
    console.log("Server closed successfully.");
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

export default app;
