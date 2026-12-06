import request from "supertest";
import { Review } from "../src/api/v1/models/interfaces";
import * as reviewRepository from "../src/api/v1/repositories/reviewRepository";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {}
}));

jest.mock("../src/api/v1/repositories/reviewRepository");

import app from "../src/app";

const mockReview: Review = {
    id: "review123",
    userId: "user123",
    movieId: "movie123",
    rating: 5,
    comment: "Excellent horror movie with a disturbing atmosphere.",
    datePosted: "2026-12-06"
};

describe("Review API", () => {
    it("should return all reviews with status 200", async () => {
        // Arrange
        jest.mocked(reviewRepository.getAllReviews).mockResolvedValue([mockReview]);

        // Act
        const res = await request(app).get("/api/v1/reviews");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockReview]);
    });

    it("should return a review by ID with status 200", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById).mockResolvedValue(mockReview);

        // Act
        const res = await request(app).get("/api/v1/reviews/review123");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(mockReview);
    });

    it("should return status 404 when review is not found", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById).mockResolvedValue(null);

        // Act
        const res = await request(app).get("/api/v1/reviews/invalid123");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBeDefined();
    });

    it("should create a review with status 201", async () => {
        // Arrange
        jest.mocked(reviewRepository.createReview).mockResolvedValue(mockReview);

        // Act
        const res = await request(app)
            .post("/api/v1/reviews")
            .send({
                userId: "user123",
                movieId: "movie123",
                rating: 5,
                comment: "Excellent horror movie with a disturbing atmosphere.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(201);
        expect(res.body.data).toEqual(mockReview);
    });
});