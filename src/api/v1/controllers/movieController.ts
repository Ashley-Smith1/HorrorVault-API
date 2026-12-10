import { Request, Response, NextFunction } from "express";
import { Movie, MovieFilters } from "../models/interfaces";
import { movieQuerySchema } from "../schemas/movieSchema";
import { getAllMovies as fetchAllMovies } from "../services/movieService";
import { getMovieById as fetchMovieById } from "../services/movieService";
import { createMovie as fetchCreateMovie } from "../services/movieService";
import { updateMovie as fetchUpdateMovie } from "../services/movieService";
import { deleteMovie as fetchDeleteMovie } from "../services/movieService";

export const getAllMovies = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // Validate query parameters
        const { error, value } = movieQuerySchema.validate(req.query, {
            abortEarly: false
        });

        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }

        // Prepare validated filters
        const filters: MovieFilters = value;

        // Retrieve filtered and sorted movies
        const movies = await fetchAllMovies(filters);

        res.status(200).json({ data: movies });
    } catch (error) {
        next(error);
    }
};

export const getMovieById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            return res.status(400).json({ error: "Invalid movie ID" });
        }

        const movie = await fetchMovieById(id);

        if (!movie) {
            return res.status(404).json({ error: "Movie not found" });
        }

        res.status(200).json({ data: movie });
    } catch (error) {
        next(error);
    }
};

export const createMovie = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const movieData: Movie = req.body;
        const newMovie = await fetchCreateMovie(movieData);
        res.status(201).json({ data: newMovie });
    } catch (error) {
        next(error);
    }
};

export const updateMovie = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            res.status(400).json({ error: "Invalid movie ID" });
            return;
        }

        const movieData: Movie = req.body;
        const updatedMovie = await fetchUpdateMovie(id, movieData);

        if (!updatedMovie) {
            res.status(404).json({ error: "Movie not found" });
            return;
        }

        res.status(200).json({ data: updatedMovie });
    } catch (error) {
        next(error);
    }
};

export const deleteMovie = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            return res.status(400).json({ error: "Invalid movie ID" });
        }

        const deleted = await fetchDeleteMovie(id);

        if (!deleted) {
            return res.status(404).json({ error: "Movie not found" });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
