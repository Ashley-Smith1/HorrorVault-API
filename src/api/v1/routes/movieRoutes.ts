import { Router } from "express";
import { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie } from "../controllers/movieController";
import { validateRequest } from "../middleware/validate";
import { movieSchema } from "../schemas/movieSchema";

const router: Router = Router();

router.get("/", getAllMovies);
router.get("/:id", getMovieById);
router.post("/", validateRequest(movieSchema), createMovie);
router.put("/:id", validateRequest(movieSchema), updateMovie);
router.delete("/:id", deleteMovie);

export default router;