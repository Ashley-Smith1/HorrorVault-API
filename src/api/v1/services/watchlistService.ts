import { Watchlist } from "../models/interfaces";
import {
    getAllWatchlist as fetchAllWatchlist,
    getWatchlistById as fetchWatchlistById,
    createWatchlist as saveWatchlist
} from "../repositories/watchlistRepository";

export const getAllWatchlist = async (): Promise<Watchlist[]> => {
    return [];
};

export const getWatchlistById = async (id: string): Promise<Watchlist | null> => {
    return null;
};

export const createWatchlist = async (watchlist: Watchlist): Promise<Watchlist> => {
    return watchlist;
};