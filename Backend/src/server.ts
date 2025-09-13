import "reflect-metadata";
import cluster from "cluster";
import { availableParallelism } from "os";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { sequelize } from "./loaders/db";
import { startScheduledJobs } from "./jobs/scheduledJobs";
import { AllRoutes } from "./router";
import { Config } from "./config";
import externalStockRoutes from "./routes/externalStocks";

const numCPUs = availableParallelism();

async function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: Config.CLIENT_URL || "http://localhost:4200",
      credentials: true,
    })
  );

  app.use("/api/stocks", externalStockRoutes);

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests from this IP, please try again later.",
  });
  app.use("/", limiter);

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));

  // Resolve Routes
  AllRoutes.forEach((route) => {
    app.use(route.path, route.handler);
  });

  return app;
}

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log(`Worker ${process.pid}: DB connected`);

    await sequelize.sync({ alter: false });
    console.log(`Worker ${process.pid}: Database synchronized.`);

    startScheduledJobs();
    console.log(`Worker ${process.pid}: Cron jobs started`);

    const app = await createApp();
    app.listen(Config.PORT, () => {
      console.log(
        `Worker ${process.pid}: Server running on port ${Config.PORT}`
      );
    });
  } catch (error) {
    console.error(`Worker ${process.pid}: Unable to start server`, error);
    process.exit(1);
  }
}

// Cluster
if (cluster.isPrimary && Config.NODE_ENV !== "development") {
  console.log(`Master ${process.pid} is running`);

  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });
} else {
  startServer();
}
