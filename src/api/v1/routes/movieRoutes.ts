import { Router } from "express";
import { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie } from "../controllers/movieController";
import { validateRequest } from "../middleware/validate";
import { movieSchema } from "../schemas/movieSchema";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";

const router: Router = Router();

// Public routes
router.get("/", getAllMovies);
router.get("/:id", getMovieById);

// Admin-only routes
router.post(
    "/",
    authenticate,
    authorize("admin"),
    validateRequest(movieSchema),
    createMovie
);

router.put(
    "/:id",
    authenticate,
    authorize("admin"),
    validateRequest(movieSchema),
    updateMovie
);

router.delete(
    "/:id",
    authenticate,
    authorize("admin"),
    deleteMovie
);

export default router;