const cors = require("cors");
const express = require("express");
const fs = require("fs");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const { ZodError } = require("zod");
const { env } = require("./config/env");
const { authRouter } = require("./routes/authRoutes");
const { taskRouter } = require("./routes/taskRoutes");
const { dashboardRouter } = require("./routes/dashboardRoutes");
const { ApiError } = require("./utils/ApiError");
const { notFoundHandler } = require("./middleware/notFound");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin.split(",").map((item) => item.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running.",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/dashboard", dashboardRouter);

const clientDistPath = path.resolve(__dirname, "../../frontend/dist");
const hasClientBuild = fs.existsSync(clientDistPath);

if (hasClientBuild) {
  app.use(express.static(clientDistPath));

  // Semua route non-API diarahkan ke React app (SPA routing).
  app.get(/^\/(?!api(?:\/|$)).*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, "index.html"));
  });
}

app.use("/api", notFoundHandler);

if (!hasClientBuild) {
  app.use(notFoundHandler);
}

app.use((err, req, res, next) => {
  if (err instanceof ZodError) {
    const issue = err.issues[0];
    return next(new ApiError(400, issue?.message || "Input tidak valid."));
  }

  return next(err);
});

app.use(errorHandler);

module.exports = { app };
