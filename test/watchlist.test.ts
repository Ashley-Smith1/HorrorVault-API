import request from "supertest";
import { Watchlist } from "../src/api/v1/models/interfaces";
import * as watchlistRepository from "../src/api/v1/repositories/watchlistRepository";
import * as movieRepository from "../src/api/v1/repositories/movieRepository";
import { auth } from "../src/config/firebaseConfig";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {
        verifyIdToken: jest.fn()
    }
}));

jest.mock("../src/api/v1/repositories/watchlistRepository");
jest.mock("../src/api/v1/repositories/movieRepository");

import app from "../src/app";

const mockWatchlist: Watchlist = {
    id: "watchlist123",
    userId: "user123",
    movieId: "movie123",
    status: "To Watch",
    dateAdded: "2026-12-06"
};

const mockMovie = {
    id: "movie123",
    title: "Sinister",
    releaseYear: 2012,
    genre: "Supernatural",
    description: "A true crime writer discovers disturbing footage.",
    director: "Scott Derrickson"
};

const mockWatchlistResponse = {
    ...mockWatchlist,
    movieTitle: "Sinister"
};

const mockUser = {
    uid: "user123",
    email: "user@example.com",
    role: "user"
} as unknown as Awaited<ReturnType<typeof auth.verifyIdToken>>;

const otherWatchlist: Watchlist = {
    ...mockWatchlist,
    id: "watchlist456",
    userId: "user456"
};

beforeEach(() => {
    jest.resetAllMocks();

    jest.mocked(auth.verifyIdToken)
        .mockResolvedValue(mockUser);

    jest.mocked(movieRepository.getMovieById)
        .mockResolvedValue(mockMovie);

    jest.mocked(watchlistRepository.getWatchlistById)
        .mockResolvedValue(mockWatchlist);
});

describe("Watchlist API", () => {

    it("should return all watchlist entries with status 200", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getAllWatchlist)
            .mockResolvedValue([mockWatchlist]);

        // Act
        const res = await request(app)
            .get("/api/v1/watchlist")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockWatchlistResponse]);
    });

    it("should return a watchlist entry by ID with status 200", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(mockWatchlist);

        // Act
        const res = await request(app)
            .get("/api/v1/watchlist/watchlist123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(mockWatchlistResponse);
    });

    it("should return status 404 when watchlist entry is not found", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .get("/api/v1/watchlist/invalid123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Watchlist not found");
    });

    it("should create a watchlist entry with status 201", async () => {
        // Arrange
        jest.mocked(watchlistRepository.createWatchlist)
            .mockResolvedValue(mockWatchlist);

        // Act
        const res = await request(app)
            .post("/api/v1/watchlist")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                status: "To Watch",
                dateAdded: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(201);
        expect(res.body.data).toEqual(mockWatchlist);

        expect(watchlistRepository.createWatchlist)
            .toHaveBeenCalledWith(
                expect.objectContaining({
                    userId: "user123"
                })
            );
    });

    it("should return status 400 when watchlist status is invalid", async () => {
        // Arrange
        const invalidWatchlist = {
            movieId: "movie123",
            status: "Completed",
            dateAdded: "2026-12-06"
        };

        // Act
        const res = await request(app)
            .post("/api/v1/watchlist")
            .set("Authorization", "Bearer user-token")
            .send(invalidWatchlist);

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe(
            '"status" must be one of [Watched, Watching, To Watch]'
        );

        expect(watchlistRepository.createWatchlist)
            .not.toHaveBeenCalled();
    });

    it("should update a watchlist entry with status 200", async () => {
        // Arrange
        const updatedWatchlist: Watchlist = {
            ...mockWatchlist,
            status: "Watched"
        };

        jest.mocked(watchlistRepository.updateWatchlist)
            .mockResolvedValue(updatedWatchlist);

        // Act
        const res = await request(app)
            .put("/api/v1/watchlist/watchlist123")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                status: "Watched",
                dateAdded: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(updatedWatchlist);

        expect(watchlistRepository.updateWatchlist)
            .toHaveBeenCalledWith(
                "watchlist123",
                expect.objectContaining({
                    userId: "user123"
                })
            );
    });

    it("should return status 404 when updating a watchlist entry that does not exist", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .put("/api/v1/watchlist/invalid123")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                status: "Watched",
                dateAdded: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Watchlist not found");

        expect(watchlistRepository.updateWatchlist)
            .not.toHaveBeenCalled();
    });

    it("should delete a watchlist entry with status 204", async () => {
        // Arrange
        jest.mocked(watchlistRepository.deleteWatchlist)
            .mockResolvedValue(true);

        // Act
        const res = await request(app)
            .delete("/api/v1/watchlist/watchlist123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(204);
        expect(res.text).toBe("");

        expect(watchlistRepository.deleteWatchlist)
            .toHaveBeenCalledWith("watchlist123");
    });

    it("should return status 404 when deleting a watchlist entry that does not exist", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .delete("/api/v1/watchlist/invalid123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Watchlist not found");

        expect(watchlistRepository.deleteWatchlist)
            .not.toHaveBeenCalled();
    });

    it("should return a null movie title when the associated movie does not exist", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(mockWatchlist);

        jest.mocked(movieRepository.getMovieById)
            .mockResolvedValue(null);

        // Act
        const res = await request(app)
            .get("/api/v1/watchlist/watchlist123")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual({
            ...mockWatchlist,
            movieTitle: null
        });
    });

    // Authentication and ownership security tests

    it("should return status 401 when authentication is missing", async () => {
        // Act
        const res = await request(app)
            .get("/api/v1/watchlist");

        // Assert
        expect(res.status).toBe(401);
        expect(res.body.error)
            .toBe("Authentication token is required");

        expect(watchlistRepository.getAllWatchlist)
            .not.toHaveBeenCalled();
    });

    it("should only return watchlist entries belonging to the authenticated user", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getAllWatchlist)
            .mockResolvedValue([
                mockWatchlist,
                otherWatchlist
            ]);

        // Act
        const res = await request(app)
            .get("/api/v1/watchlist")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockWatchlistResponse]);
    });

    it("should prevent users from viewing another user's watchlist entry", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(otherWatchlist);

        // Act
        const res = await request(app)
            .get("/api/v1/watchlist/watchlist456")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(403);
        expect(res.body.error)
            .toBe("You do not own this watchlist entry");
    });

    it("should prevent users from updating another user's watchlist entry", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(otherWatchlist);

        // Act
        const res = await request(app)
            .put("/api/v1/watchlist/watchlist456")
            .set("Authorization", "Bearer user-token")
            .send({
                movieId: "movie123",
                status: "Watched",
                dateAdded: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(403);
        expect(res.body.error)
            .toBe("You do not own this watchlist entry");

        expect(watchlistRepository.updateWatchlist)
            .not.toHaveBeenCalled();
    });

    it("should prevent users from deleting another user's watchlist entry", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById)
            .mockResolvedValue(otherWatchlist);

        // Act
        const res = await request(app)
            .delete("/api/v1/watchlist/watchlist456")
            .set("Authorization", "Bearer user-token");

        // Assert
        expect(res.status).toBe(403);
        expect(res.body.error)
            .toBe("You do not own this watchlist entry");

        expect(watchlistRepository.deleteWatchlist)
            .not.toHaveBeenCalled();
    });

    it("should prevent users from submitting another user's ID", async () => {
        // Act
        const res = await request(app)
            .post("/api/v1/watchlist")
            .set("Authorization", "Bearer user-token")
            .send({
                userId: "user456",
                movieId: "movie123",
                status: "To Watch",
                dateAdded: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error)
            .toBe('"userId" is not allowed');

        expect(watchlistRepository.createWatchlist)
            .not.toHaveBeenCalled();
    });
});