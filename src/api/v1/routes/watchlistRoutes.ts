import { Router } from "express";
import { getAllWatchlist, getWatchlistById, createWatchlist, updateWatchlist, deleteWatchlist } from "../controllers/watchlistController";
import { validateRequest } from "../middleware/validate";
import { watchlistSchema } from "../schemas/watchlistSchema";

const router: Router = Router();

// GET /api/v1/watchlist - Get all watchlists
router.get("/", getAllWatchlist);

// GET /api/v1/watchlist/:id - Get a specific watchlist
router.get("/:id", getWatchlistById);

// POST /api/v1/watchlist - Create a new watchlist
router.post("/", validateRequest(watchlistSchema), createWatchlist);

// PUT /api/v1/watchlist/:id - Update a specific watchlist
router.put("/:id", validateRequest(watchlistSchema), updateWatchlist);

// DELETE /api/v1/watchlist/:id - Delete a specific watchlist
router.delete("/:id", deleteWatchlist);

export default router;