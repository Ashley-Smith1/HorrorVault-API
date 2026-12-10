import { Request, Response, NextFunction } from "express";
import { Review } from "../models/interfaces";
import { AuthenticatedRequest } from "../models/authTypes";

import {
    getAllReviews as fetchAllReviews,
    getReviewById as fetchReviewById,
    createReview as fetchCreateReview,
    updateReview as fetchUpdateReview,
    deleteReview as fetchDeleteReview
} from "../services/reviewService";

export const getAllReviews = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const reviews = await fetchAllReviews();

        res.status(200).json({ data: reviews });
    } catch (error) {
        next(error);
    }
};

export const getReviewById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string" || !id) {
            return res.status(400).json({
                error: "Invalid Review ID"
            });
        }

        const review = await fetchReviewById(id);

        if (!review) {
            return res.status(404).json({
                error: "Review not found"
            });
        }

        res.status(200).json({ data: review });
    } catch (error) {
        next(error);
    }
};

export const createReview = async (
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

        const reviewData: Review = {
            ...req.body,
            userId: req.user.uid
        };

        const newReview = await fetchCreateReview(reviewData);

        res.status(201).json({ data: newReview });
    } catch (error) {
        next(error);
    }
};

export const updateReview = async (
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
                error: "Invalid Review ID"
            });
        }

        const existingReview = await fetchReviewById(id);

        if (!existingReview) {
            return res.status(404).json({
                error: "Review not found"
            });
        }

        // Verify ownership
        if (existingReview.userId !== req.user.uid) {
            return res.status(403).json({
                error: "You do not own this review"
            });
        }

        const reviewData: Review = {
            ...req.body,
            userId: req.user.uid
        };

        const updatedReview = await fetchUpdateReview(
            id,
            reviewData
        );

        if (!updatedReview) {
            return res.status(404).json({
                error: "Review not found"
            });
        }

        res.status(200).json({ data: updatedReview });
    } catch (error) {
        next(error);
    }
};

export const deleteReview = async (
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
                error: "Invalid Review ID"
            });
        }

        const existingReview = await fetchReviewById(id);

        if (!existingReview) {
            return res.status(404).json({
                error: "Review not found"
            });
        }

        // Allow the owner or an administrator to delete
        if (
            existingReview.userId !== req.user.uid &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                error: "You do not have permission to delete this review"
            });
        }

        const deleted = await fetchDeleteReview(id);

        if (!deleted) {
            return res.status(404).json({
                error: "Review not found"
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};