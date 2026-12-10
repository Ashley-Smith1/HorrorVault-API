import { Movie, MovieFilters } from "../models/interfaces";
import {
    getAllMovies as fetchAllMovies,
    getMovieById as fetchMovieById,
    createMovie as saveMovie,
    updateMovie as modifyMovie,
    deleteMovie as removeMovie
} from "../repositories/movieRepository";

export const getAllMovies = async (filters?: MovieFilters): Promise<Movie[]> => {
    let movies = await fetchAllMovies();

    // Filter by genre
    if (filters?.genre) {
        movies = movies.filter(
            (movie) => movie.genre.toLowerCase() === filters.genre!.toLowerCase()
        );
    }

    // Filter by release year
    if (filters?.releaseYear !== undefined) {
        movies = movies.filter(
            (movie) => movie.releaseYear === filters.releaseYear
        );
    }

    // Sort by title
    if (filters?.sortBy === "title") {
        movies.sort((a, b) => a.title.localeCompare(b.title));
    }

    // Sort by release year
    if (filters?.sortBy === "releaseYear") {
        movies.sort((a, b) => a.releaseYear - b.releaseYear);
    }

    // Reverse the sorted results for descending order
    if (filters?.sortBy && filters.sortOrder === "desc") {
        movies.reverse();
    }

    return movies;
};

export const getMovieById = async (id: string): Promise<Movie | null> => {
    return fetchMovieById(id);
};

export const createMovie = async (movie: Movie): Promise<Movie> => {
    return saveMovie(movie);
};

export const updateMovie = async (id: string, movie: Movie): Promise<Movie | null> => {
    return modifyMovie(id, movie);
};

export const deleteMovie = async (id: string): Promise<boolean> => {
    return removeMovie(id);
};