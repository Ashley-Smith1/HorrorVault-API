import { Watchlist } from "../models/interfaces";
import {
    getAllWatchlist as fetchAllWatchlist,
    getWatchlistById as fetchWatchlistById,
    createWatchlist as saveWatchlist
} from "../repositories/watchlistRepository";

export const getAllWatchlist = async (): Promise<Watchlist[]> => {
    return fetchAllWatchlist();
};

export const getWatchlistById = async (id: string): Promise<Watchlist | null> => {
    return fetchWatchlistById(id);
};

export const createWatchlist = async (watchlist: Watchlist): Promise<Watchlist> => {
    return saveWatchlist(watchlist);
};