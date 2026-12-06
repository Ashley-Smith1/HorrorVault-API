import { Movie } from "../models/interfaces";
import { db } from "../../../config/firebaseConfig";

export const getAllMovies = async (): Promise<Movie[]> => {
    const snapshot = await db.collection("movies").get();
    const movies: Movie[] = [];

    snapshot.forEach((doc) => {
        movies.push({
            ...doc.data(),
            id: doc.id
        } as Movie);
    });

    return movies;
};

export const getMovieById = async (id: string): Promise<Movie | null> => {
    const doc = await db.collection("movies").doc(id).get();
    if (!doc.exists) {
        return null;
    }
    return {
        ...doc.data(),
        id: doc.id
    } as Movie;
};

export const createMovie = async (movie: Movie): Promise<Movie> => {
    const docRef = await db.collection("movies").add(movie);
    return {
        ...movie,
        id: docRef.id
    } as Movie;
};