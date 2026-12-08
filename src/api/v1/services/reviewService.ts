import { Review } from "../models/interfaces";
import {
    getAllReviews as fetchAllReviews,
    getReviewById as fetchReviewById,
    createReview as saveReview,
    updateReview as saveUpdatedReview,
    deleteReview as removeReview
} from "../repositories/reviewRepository";

export const getAllReviews = async (): Promise<Review[]> => {
    return fetchAllReviews();
};

export const getReviewById = async (id: string): Promise<Review | null> => {
    return fetchReviewById(id);
};

export const createReview = async (review: Review): Promise<Review> => {
    return saveReview(review);
};

export const updateReview = async (id: string, review: Review): Promise<Review | null> => {
    return saveUpdatedReview(id, review);
};

export const deleteReview = async (id: string): Promise<boolean> => {
    return removeReview(id);
};