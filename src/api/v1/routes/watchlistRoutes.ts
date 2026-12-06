import { Router } from "express";
import { getAllWatchlist, getWatchlistById, createWatchlist } from "../controllers/watchlistController";

const router = Router();

// GET /api/v1/watchlist - Get all watchlists
router.get("/", getAllWatchlist);

// GET /api/v1/watchlist/:id - Get a specific watchlist
router.get("/:id", getWatchlistById);

// POST /api/v1/watchlist - Create a new watchlist
router.post("/", createWatchlist);

export default router;