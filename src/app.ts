import express, { Express, Request, Response } from "express";
import morgan from "morgan";

import movieRoutes from "./api/v1/routes/movieRoutes";
import watchlistRoutes from "./api/v1/routes/watchlistRoutes";
import reviewRoutes from "./api/v1/routes/reviewRoutes";

import { errorHandler } from "./api/v1/middleware/errorHandler";
import { notFound } from "./api/v1/middleware/notFound";

const app: Express = express();

// Middleware
app.use(morgan("dev"));
app.use(express.json());

// API routes
app.use("/api/v1/movies", movieRoutes);
app.use("/api/v1/watchlist", watchlistRoutes);
app.use("/api/v1/reviews", reviewRoutes);

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({ status: "OK" });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

export default app;