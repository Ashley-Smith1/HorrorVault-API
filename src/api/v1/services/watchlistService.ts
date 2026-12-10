import { Watchlist, WatchlistResponse } from "../models/interfaces";
import { getMovieById } from "../repositories/movieRepository";

import {
    getAllWatchlist as fetchAllWatchlist,
    getWatchlistById as fetchWatchlistById,
    createWatchlist as saveWatchlist,
    updateWatchlist as modifyWatchlist,
    deleteWatchlist as removeWatchlist
} from "../repositories/watchlistRepository";

// Add the movie title to a watchlist response
const addMovieTitle = async (
    watchlist: Watchlist
): Promise<WatchlistResponse> => {
    const movie = await getMovieById(watchlist.movieId);

    return {
        ...watchlist,
        movieTitle: movie?.title ?? null
    };
};

// Return only entries belonging to the authenticated user
export const getAllWatchlist = async (
    userId: string
): Promise<WatchlistResponse[]> => {
    const watchlist = await fetchAllWatchlist();

    const userWatchlist = watchlist.filter(
        (entry) => entry.userId === userId
    );

    return Promise.all(
        userWatchlist.map(addMovieTitle)
    );
}

export const getWatchlistById = async (
    id: string
): Promise<WatchlistResponse | null> => {
    const watchlist = await fetchWatchlistById(id);

    if (!watchlist) {
        return null;
    }

    return addMovieTitle(watchlist);
};

export const createWatchlist = async (
    watchlist: Watchlist
): Promise<Watchlist> => {
    return saveWatchlist(watchlist);
};

export const updateWatchlist = async (
    id: string,
    watchlist: Watchlist
): Promise<Watchlist | null> => {
    return modifyWatchlist(id, watchlist);
};

export const deleteWatchlist = async (
    id: string
): Promise<boolean> => {
    return removeWatchlist(id);
};