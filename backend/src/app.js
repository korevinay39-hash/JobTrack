import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import applicationRoutes from "./routes/application.js";
import dashboardRoutes from "./routes/dashboard.js";

import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));
app.use(express.json());
app.use(morgan("dev"));

// Health API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "JobTrack API is running"
    });
});

// Error handling
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);

export default app;