import { Review } from "../models/interfaces";

export const getAllReviews = async (): Promise<Review[]> => {
    return [];
};

export const getReviewById = async (id: string): Promise<Review | null> => {
    return null;
};

export const createReview = async (review: Review): Promise<Review> => {
    return review;
};