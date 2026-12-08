import { Request, Response, NextFunction } from "express";
import { Review } from "../models/interfaces";
import {
    getAllReviews as fetchAllReviews,
    getReviewById as fetchReviewById,
    createReview as fetchCreateReview,
    updateReview as fetchUpdateReview,
    deleteReview as fetchDeleteReview
} from "../services/reviewService";

export const getAllReviews = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const reviews = await fetchAllReviews();
        res.status(200).json({ data: reviews });
    } catch (error) {
        next(error);
    }
};

export const getReviewById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        if (typeof id !== "string" || !id) {
            return res.status(400).json({ error: "Invalid Review ID" });
        }
        const review = await fetchReviewById(id);
        if (!review) {
            return res.status(404).json({ error: "Review not found" });
        }
        res.status(200).json({ data: review });
    } catch (error) {
        next(error);
    }
};

export const createReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const reviewData: Review = req.body;
        const newReview = await fetchCreateReview(reviewData);
        res.status(201).json({ data: newReview });
    } catch (error) {
        next(error);
    }
};

export const updateReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        if (typeof id !== "string" || !id) {
            return res.status(400).json({ error: "Invalid Review ID" });
        }
        const reviewData: Review = req.body;
        const updatedReview = await fetchUpdateReview(id, reviewData);
        if (!updatedReview) {
            return res.status(404).json({ error: "Review not found" });
        }
        res.status(200).json({ data: updatedReview });
    } catch (error) {
        next(error);
    }
};

export const deleteReview = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        if (typeof id !== "string" || !id) {
            return res.status(400).json({ error: "Invalid Review ID" });
        }
        const deleted = await fetchDeleteReview(id);
        if (!deleted) {
            return res.status(404).json({ error: "Review not found" });
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
};