import { Review, ReviewResponse } from "../models/interfaces";
import { getMovieById } from "../repositories/movieRepository";

import {
    getAllReviews as fetchAllReviews,
    getReviewById as fetchReviewById,
    createReview as saveReview,
    updateReview as saveUpdatedReview,
    deleteReview as removeReview
} from "../repositories/reviewRepository";

// Add the movie title to a review response
const addMovieTitle = async (
    review: Review
): Promise<ReviewResponse> => {
    const movie = await getMovieById(review.movieId);

    return {
        ...review,
        movieTitle: movie?.title ?? null
    };
};

export const getAllReviews = async (): Promise<ReviewResponse[]> => {
    const reviews = await fetchAllReviews();

    return Promise.all(
        reviews.map(addMovieTitle)
    );
};

export const getReviewById = async (
    id: string
): Promise<ReviewResponse | null> => {
    const review = await fetchReviewById(id);

    if (!review) {
        return null;
    }

    return addMovieTitle(review);
};

export const createReview = async (
    review: Review
): Promise<Review> => {
    return saveReview(review);
};

export const updateReview = async (
    id: string,
    review: Review
): Promise<Review | null> => {
    return saveUpdatedReview(id, review);
};

export const deleteReview = async (
    id: string
): Promise<boolean> => {
    return removeReview(id);
};