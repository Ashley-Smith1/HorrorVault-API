import { Review } from "../models/interfaces";
import {
    getAllReviews as fetchAllReviews,
    getReviewById as fetchReviewById,
    createReview as saveReview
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