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

export const updateMovie = async (id: string, movie: Movie): Promise<Movie | null> => {
    const docRef = db.collection("movies").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    await docRef.update({ ...movie });

    const updatedDoc = await docRef.get();

    return {
        ...updatedDoc.data(),
        id: updatedDoc.id
    } as Movie;
};

export const deleteMovie = async (id: string): Promise<boolean> => {
    const docRef = db.collection("movies").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return false;
    }

    await docRef.delete();
    return true;
};
