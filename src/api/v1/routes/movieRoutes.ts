import { Router } from "express";
import { getAllMovies, getMovieById, createMovie, updateMovie } from "../controllers/movieController";

const router = Router();

router.get("/", getAllMovies);
router.get("/:id", getMovieById);
router.post("/", createMovie);
router.put("/:id", updateMovie);

export default router;