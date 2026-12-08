import { Watchlist } from "../models/interfaces";
import {
    getAllWatchlist as fetchAllWatchlist,
    getWatchlistById as fetchWatchlistById,
    createWatchlist as saveWatchlist,
    updateWatchlist as modifyWatchlist,
    deleteWatchlist as removeWatchlist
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

export const updateWatchlist = async (id: string, watchlist: Watchlist): Promise<Watchlist | null> => {
    return modifyWatchlist(id, watchlist);
};

export const deleteWatchlist = async (id: string): Promise<boolean> => {
    return removeWatchlist(id);
};