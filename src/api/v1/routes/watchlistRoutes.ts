import { Router } from "express";
import { getAllWatchlist, getWatchlistById, createWatchlist, updateWatchlist, deleteWatchlist } from "../controllers/watchlistController";
import { validateRequest } from "../middleware/validate";
import { watchlistSchema } from "../schemas/watchlistSchema";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";

const router: Router = Router();

router.get(
    "/",
    authenticate,
    authorize("user", "admin"),
    getAllWatchlist
);

router.get(
    "/:id",
    authenticate,
    authorize("user", "admin"),
    getWatchlistById
);

router.post(
    "/",
    authenticate,
    authorize("user", "admin"),
    validateRequest(watchlistSchema),
    createWatchlist
);

router.put(
    "/:id",
    authenticate,
    authorize("user", "admin"),
    validateRequest(watchlistSchema),
    updateWatchlist
);

router.delete(
    "/:id",
    authenticate,
    authorize("user", "admin"),
    deleteWatchlist
);

export default router;