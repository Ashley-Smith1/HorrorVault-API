import { Router } from "express";
import { getAllWatchlist, getWatchlistById, createWatchlist, updateWatchlist, deleteWatchlist } from "../controllers/watchlistController";

const router = Router();

// GET /api/v1/watchlist - Get all watchlists
router.get("/", getAllWatchlist);

// GET /api/v1/watchlist/:id - Get a specific watchlist
router.get("/:id", getWatchlistById);

// POST /api/v1/watchlist - Create a new watchlist
router.post("/", createWatchlist);

// PUT /api/v1/watchlist/:id - Update a specific watchlist
router.put("/:id", updateWatchlist);

// DELETE /api/v1/watchlist/:id - Delete a specific watchlist
router.delete("/:id", deleteWatchlist);

export default router;