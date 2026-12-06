import { Movie } from "../models/interfaces";
import {
    getAllMovies as fetchAllMovies,
    getMovieById as fetchMovieById,
    createMovie as saveMovie
} from "../repositories/movieRepository";

export const getAllMovies = async (): Promise<Movie[]> => {
    return fetchAllMovies();
};

export const getMovieById = async (id: string): Promise<Movie | null> => {
    return fetchMovieById(id);
};

export const createMovie = async (movie: Movie): Promise<Movie> => {
    return saveMovie(movie);
};