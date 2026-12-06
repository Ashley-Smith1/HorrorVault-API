import express, { Express, Request, Response } from "express";
import movieRoutes from "./api/v1/routes/movieRoutes";
import watchlistRoutes from "./api/v1/routes/watchlistRoutes";
import reviewRoutes from "./api/v1/routes/reviewRoutes";

const app: Express = express();

app.use(express.json());
app.use("/api/v1/movies", movieRoutes);
app.use("/api/v1/watchlist", watchlistRoutes);
app.use("/api/v1/reviews", reviewRoutes);

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({ status: "OK" });
});

export default app;