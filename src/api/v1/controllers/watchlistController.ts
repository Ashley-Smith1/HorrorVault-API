import { Request, Response, NextFunction } from "express";
import { Watchlist } from "../models/interfaces";
import {
    getAllWatchlist as fetchAllWatchlist,
    getWatchlistById as fetchWatchlistById,
    createWatchlist as fetchCreateWatchlist
} from "../services/watchlistService";

export const getAllWatchlist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const watchlists = await fetchAllWatchlist();
        res.status(200).json({ data: watchlists });
    } catch (error) {
        next(error);
    }
};

export const getWatchlistById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            return res.status(400).json({ error: "Invalid watchlist ID" });
        }

        const watchlist = await fetchWatchlistById(id);

        if (!watchlist) {
            return res.status(404).json({ error: "Watchlist not found" });
        }
        res.status(200).json({ data: watchlist });
    } catch (error) {
        next(error);
    }
};

export const createWatchlist = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const watchlistData: Watchlist = req.body;
        const newWatchlist = await fetchCreateWatchlist(watchlistData);
        res.status(201).json({ data: newWatchlist });
    } catch (error) {
        next(error);
    }
};
