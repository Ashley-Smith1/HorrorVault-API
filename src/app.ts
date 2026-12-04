import express, { Express, Request, Response } from "express";

const app: Express = express();

app.use(express.json());

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({ status: "OK" });
});

export default app;