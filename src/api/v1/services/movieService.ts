import { Movie } from "../models/interfaces";

export const getAllMovies = async (): Promise<Movie[]> => {
    return [];
};

export const getMovieById = async (id: string): Promise<Movie | null> => {
    return null;
};

export const createMovie = async (movie: Movie): Promise<Movie> => {
    return movie;
};