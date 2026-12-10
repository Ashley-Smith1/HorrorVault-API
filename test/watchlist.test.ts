import request from "supertest";
import { Watchlist } from "../src/api/v1/models/interfaces";
import * as watchlistRepository from "../src/api/v1/repositories/watchlistRepository";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {}
}));

jest.mock("../src/api/v1/repositories/watchlistRepository");

import app from "../src/app";

const mockWatchlist: Watchlist = {
    id: "watchlist123",
    userId: "user123",
    movieId: "movie123",
    status: "To Watch",
    dateAdded: "2026-12-06"
};

describe("Watchlist API", () => {
    it("should return all watchlist entries with status 200", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getAllWatchlist).mockResolvedValue([mockWatchlist]);

        // Act
        const res = await request(app).get("/api/v1/watchlist");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockWatchlist]);
    });

    it("should return a watchlist entry by ID with status 200", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById).mockResolvedValue(mockWatchlist);

        // Act
        const res = await request(app).get("/api/v1/watchlist/watchlist123");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(mockWatchlist);
    });

    it("should return status 404 when watchlist entry is not found", async () => {
        // Arrange
        jest.mocked(watchlistRepository.getWatchlistById).mockResolvedValue(null);

        // Act
        const res = await request(app).get("/api/v1/watchlist/invalid123");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBeDefined();
    });

    it("should create a watchlist entry with status 201", async () => {
        // Arrange
        jest.mocked(watchlistRepository.createWatchlist).mockResolvedValue(mockWatchlist);

        // Act
        const res = await request(app)
            .post("/api/v1/watchlist")
            .send({
                userId: "user123",
                movieId: "movie123",
                status: "To Watch",
                dateAdded: "2026-12-06"
            });

        // Assert
        expect(res.status).toBe(201);
        expect(res.body.data).toEqual(mockWatchlist);
    });

    it("should return status 400 when watchlist status is invalid", async () => {
        // Arrange
        const invalidWatchlist = {
            userId: "user123",
            movieId: "movie123",
            status: "Completed",
            dateAdded: "2026-12-06"
        };

        // Act
        const res = await request(app)
            .post("/api/v1/watchlist")
            .send(invalidWatchlist);

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe('"status" must be one of [Watched, Watching, To Watch]');
        expect(watchlistRepository.createWatchlist).not.toHaveBeenCalled();
        });

    it("should update a watchlist entry with status 200", async () => {
        // Arrange
        const updatedWatchlist: Watchlist = {
            ...mockWatchlist,
            status: "Watched"
        };
        jest.mocked(watchlistRepository.updateWatchlist).mockResolvedValue(updatedWatchlist);

        // Act
        const res = await request(app)
            .put("/api/v1/watchlist/watchlist123")
            .send({
                userId: "user123",
                movieId: "movie123",
                status: "Watched",
                dateAdded: "2026-12-06",
            });

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(updatedWatchlist);
        });

    it("should return status 404 when updating a watchlist entry that does not exist", async () => {
        // Arrange
        jest.mocked(watchlistRepository.updateWatchlist).mockResolvedValue(null);

        // Act
        const res = await request(app)
            .put("/api/v1/watchlist/invalid123")
            .send({
                userId: "user123",
                movieId: "movie123",
                status: "Watched",
                dateAdded: "2026-12-06",
            });

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Watchlist not found");
        });

    it("should delete a watchlist entry with status 204", async () => {
        // Arrange
        jest.mocked(watchlistRepository.deleteWatchlist).mockResolvedValue(true);

        // Act
        const res = await request(app).delete("/api/v1/watchlist/watchlist123");
            
        // Assert
        expect(res.status).toBe(204);
        expect(res.text).toBe("");
        expect(watchlistRepository.deleteWatchlist).toHaveBeenCalledWith("watchlist123");
        });

    it("should return status 404 when deleting a watchlist entry that does not exist", async () => {
        // Arrange
        jest.mocked(watchlistRepository.deleteWatchlist).mockResolvedValue(false);

        // Act
        const res = await request(app).delete("/api/v1/watchlist/invalid123");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Watchlist not found");
        expect(watchlistRepository.deleteWatchlist).toHaveBeenCalledWith("invalid123");
        });
}); 