import express from "express";
import healthRoutes from "./modules/health/health.routes"

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "shopsphere-api",
    timestamp: new Date().toISOString()
  });
});

app.use("/health", healthRoutes);

export default app;