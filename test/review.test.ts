import request from "supertest";
import { Review } from "../src/api/v1/models/interfaces";
import * as reviewRepository from "../src/api/v1/repositories/reviewRepository";
import * as movieRepository from "../src/api/v1/repositories/movieRepository";
import { auth } from "../src/config/firebaseConfig";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {
        verifyIdToken: jest.fn()
    }
}));

jest.mock("../src/api/v1/repositories/reviewRepository");
jest.mock("../src/api/v1/repositories/movieRepository");

import app from "../src/app";

const mockReview: Review = {
    id: "review123",
    userId: "user123",
    movieId: "movie123",
    rating: 5,
    comment: "Excellent horror movie with a disturbing atmosphere.",
    datePosted: "2026-12-06"
};

const mockMovie = {
    id: "movie123",
    title: "Sinister",
    releaseYear: 2012,
    genre: "Supernatural",
    description: "A true crime writer discovers disturbing footage.",
    director: "Scott Derrickson"
};

const mockReviewResponse = {
    ...mockReview,
    movieTitle: "Sinister"
};

const mockUser = {
    uid: "user123",
    email: "user@example.com",
    role: "user"
} as unknown as Awaited<ReturnType<typeof auth.verifyIdToken>>;

const mockAdmin = {
    uid: "admin123",
    email: "admin@example.com",
    role: "admin"
} as unknown as Awaited<ReturnType<typeof auth.verifyIdToken>>;

const otherReview: Review = {
    ...mockReview,
    id: "review456",
    userId: "user456"
};

beforeEach(() => {
    jest.resetAllMocks();

    jest.mocked(auth.verifyIdToken)
        .mockResolvedValue(mockUser);

    jest.mocked(movieRepository.getMovieById)
        .mockResolvedValue(mockMovie);

    jest.mocked(reviewRepository.getReviewById)
        .mockResolvedValue(mockReview);
});

describe("Review API", () => {

    it("should return all reviews with status 200", async () => {
        // Arrange
        jest.mocked(reviewRepository.getAllReviews)
            .mockResolvedValue([mockReview]);

        // Act
        const res = await request(app)
            .get("/api/v1/reviews");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockReviewResponse]);
    });

    it("should return a review by ID with status 200", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(mockReview);

        // Act
        const res = await request(app)
            .get("/api/v1/reviews/review123");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(mockReviewResponse);
    });

    it("should return status 404 when review is not found", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .get("/api/v1/reviews/invalid123");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Review not found");
    });

    it("should create a review with status 201", async () => {
        // Arrange
        jest.mocked(reviewRepository.createReview)
            .mockResolvedValue(mockReview);

        // Act
        const res = await request(app)
            .post("/api/v1/reviews")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                rating: 5,
                comment: "Excellent horror movie with a disturbing atmosphere.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(201);
        expect(res.body.data).toEqual(mockReview);

        expect(reviewRepository.createReview)
            .toHaveBeenCalledWith(
                expect.objectContaining({
                    userId: "user123"
                })
            );
    });

    it("should return status 400 when review rating is invalid", async () => {
        // Arrange
        const invalidReview = {
            movieId: "movie123",
            rating: 6,
            comment: "Excellent horror movie.",
            datePosted: "2026-12-06"
        };

        // Act
        const res = await request(app)
            .post("/api/v1/reviews")
            .set("Authorization", "Bearer user-token")
            .send(invalidReview);

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe(
            '"rating" must be less than or equal to 5'
        );

        expect(reviewRepository.createReview)
            .not.toHaveBeenCalled();
    });

    it("should update a review with status 200", async () => {
        // Arrange
        const updatedReview: Review = {
            ...mockReview,
            rating: 4,
            comment: "Great movie with excellent suspense."
        };

        jest.mocked(reviewRepository.updateReview)
            .mockResolvedValue(updatedReview);

        // Act
        const res = await request(app)
            .put("/api/v1/reviews/review123")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                rating: 4,
                comment: "Great movie with excellent suspense.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(updatedReview);

        expect(reviewRepository.updateReview)
            .toHaveBeenCalledWith(
                "review123",
                expect.objectContaining({
                    userId: "user123"
                })
            );
    });

    it("should return status 404 when updating a review that does not exist", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .put("/api/v1/reviews/invalid123")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                rating: 4,
                comment: "Great movie with excellent suspense.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Review not found");

        expect(reviewRepository.updateReview)
            .not.toHaveBeenCalled();
    });

    it("should delete a review with status 204", async () => {
        // Arrange
        jest.mocked(reviewRepository.deleteReview)
            .mockResolvedValue(true);

        // Act
        const res = await request(app)
            .delete("/api/v1/reviews/review123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(204);
        expect(res.text).toBe("");

        expect(reviewRepository.deleteReview)
            .toHaveBeenCalledWith("review123");
    });

    it("should return status 404 when deleting a review that does not exist", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .delete("/api/v1/reviews/invalid123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Review not found");

        expect(reviewRepository.deleteReview)
            .not.toHaveBeenCalled();
    });

    it("should return a null movie title when the associated movie does not exist", async () => {
        // Arrange
        jest.mocked(movieRepository.getMovieById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .get("/api/v1/reviews/review123");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual({
            ...mockReview,
            movieTitle: null
        });
    });

    // Authentication and ownership security tests

    it("should return status 401 when creating a review without authentication", async () => {
        // Act
        const res = await request(app)
            .post("/api/v1/reviews");

        // Assert
        expect(res.status).toBe(401);
        expect(res.body.error)
            .toBe("Authentication token is required");

        expect(reviewRepository.createReview)
            .not.toHaveBeenCalled();
    });

    it("should allow guests to browse reviews without authentication", async () => {
        // Arrange
        jest.mocked(reviewRepository.getAllReviews)
            .mockResolvedValue([mockReview]);

        // Act
        const res = await request(app)
            .get("/api/v1/reviews");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockReviewResponse]);

        expect(auth.verifyIdToken)
            .not.toHaveBeenCalled();
    });

    it("should prevent users from updating another user's review", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(otherReview);

        // Act
        const res = await request(app)
            .put("/api/v1/reviews/review456")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                rating: 4,
                comment: "Updated review.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(403);
        expect(res.body.error)
            .toBe("You do not own this review");

        expect(reviewRepository.updateReview)
            .not.toHaveBeenCalled();
    });

    it("should prevent users from deleting another user's review", async () => {
        // Arrange
        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(otherReview);

        // Act
        const res = await request(app)
            .delete("/api/v1/reviews/review456")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(403);
        expect(res.body.error)
            .toBe("You do not have permission to delete this review");

        expect(reviewRepository.deleteReview)
            .not.toHaveBeenCalled();
    });

    it("should allow administrators to delete another user's review", async () => {
        // Arrange
        jest.mocked(auth.verifyIdToken)
            .mockResolvedValue(mockAdmin);

        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(otherReview);

        jest.mocked(reviewRepository.deleteReview)
            .mockResolvedValue(true);

        // Act
        const res = await request(app)
            .delete("/api/v1/reviews/review456")
            .set("Authorization", "Bearer admin-token");

        // Assert
        expect(res.status).toBe(204);
        expect(res.text).toBe("");

        expect(reviewRepository.deleteReview)
            .toHaveBeenCalledWith("review456");
    });

    it("should prevent administrators from editing another user's review", async () => {
        // Arrange
        jest.mocked(auth.verifyIdToken)
            .mockResolvedValue(mockAdmin);

        jest.mocked(reviewRepository.getReviewById)
            .mockResolvedValue(otherReview);

        // Act
        const res = await request(app)
            .put("/api/v1/reviews/review456")
            .set("Authorization", "Bearer admin-token")
            .send({
                movieId: "movie123",
                rating: 1,
                comment: "Updated review.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(403);
        expect(res.body.error)
            .toBe("You do not own this review");

        expect(reviewRepository.updateReview)
            .not.toHaveBeenCalled();
    });

    it("should prevent users from submitting another user's ID", async () => {
        // Act
        const res = await request(app)
            .post("/api/v1/reviews")
            .set("Authorization", "Bearer user-token")
            .send({
                userId: "user456",
                movieId: "movie123",
                rating: 5,
                comment: "Excellent horror movie.",
                datePosted: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error)
            .toBe('"userId" is not allowed');

        expect(reviewRepository.createReview)
            .not.toHaveBeenCalled();
    });
});