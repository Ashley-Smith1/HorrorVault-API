import { Response, NextFunction } from "express";
import { Watchlist } from "../models/interfaces";
import { AuthenticatedRequest } from "../models/authTypes";

import {
    getAllWatchlist as fetchAllWatchlist,
    getWatchlistById as fetchWatchlistById,
    createWatchlist as fetchCreateWatchlist,
    updateWatchlist as fetchModifyWatchlist,
    deleteWatchlist as fetchRemoveWatchlist
} from "../services/watchlistService";

export const getAllWatchlist = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                error: "Authentication required"
            });
        }

        const watchlists = await fetchAllWatchlist(req.user.uid);

        res.status(200).json({ data: watchlists });
    } catch (error) {
        next(error);
    }
};

export const getWatchlistById = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                error: "Authentication required"
            });
        }

        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            return res.status(400).json({
                error: "Invalid watchlist ID"
            });
        }

        const watchlist = await fetchWatchlistById(id);

        if (!watchlist) {
            return res.status(404).json({
                error: "Watchlist not found"
            });
        }

        // Verify ownership
        if (watchlist.userId !== req.user.uid) {
            return res.status(403).json({
                error: "You do not own this watchlist entry"
            });
        }

        res.status(200).json({ data: watchlist });
    } catch (error) {
        next(error);
    }
};

export const createWatchlist = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                error: "Authentication required"
            });
        }

        const watchlistData: Watchlist = {
            ...req.body,
            userId: req.user.uid
        };

        const newWatchlist = await fetchCreateWatchlist(watchlistData);

        res.status(201).json({ data: newWatchlist });
    } catch (error) {
        next(error);
    }
};

export const updateWatchlist = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: "Authentication required"
            });
            return;
        }

        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            res.status(400).json({
                error: "Invalid watchlist ID"
            });
            return;
        }

        const existingWatchlist = await fetchWatchlistById(id);

        if (!existingWatchlist) {
            res.status(404).json({
                error: "Watchlist not found"
            });
            return;
        }

        // Verify ownership
        if (existingWatchlist.userId !== req.user.uid) {
            res.status(403).json({
                error: "You do not own this watchlist entry"
            });
            return;
        }

        const watchlistData: Watchlist = {
            ...req.body,
            userId: req.user.uid
        };

        const updatedWatchlist = await fetchModifyWatchlist(
            id,
            watchlistData
        );

        if (!updatedWatchlist) {
            res.status(404).json({
                error: "Watchlist not found"
            });
            return;
        }

        res.status(200).json({ data: updatedWatchlist });
    } catch (error) {
        next(error);
    }
};

export const deleteWatchlist = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                error: "Authentication required"
            });
        }

        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            return res.status(400).json({
                error: "Invalid watchlist ID"
            });
        }

        const existingWatchlist = await fetchWatchlistById(id);

        if (!existingWatchlist) {
            return res.status(404).json({
                error: "Watchlist not found"
            });
        }

        // Verify ownership
        if (existingWatchlist.userId !== req.user.uid) {
            return res.status(403).json({
                error: "You do not own this watchlist entry"
            });
        }

        const deleted = await fetchRemoveWatchlist(id);

        if (!deleted) {
            return res.status(404).json({
                error: "Watchlist not found"
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};
