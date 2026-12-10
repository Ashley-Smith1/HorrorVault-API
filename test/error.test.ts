import request from "supertest";
import * as movieRepository from "../src/api/v1/repositories/movieRepository";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {}
}));

jest.mock("../src/api/v1/repositories/movieRepository");

import app from "../src/app";

describe("API Error Handling", () => {

    it("should return status 404 when a route does not exist", async () => {
        // Act
        const res = await request(app)
            .get("/api/v1/unknown");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Route not found");
    });

    it("should return status 400 when JSON is invalid", async () => {
        // Act
        const res = await request(app)
            .post("/api/v1/movies")
            .set("Content-Type", "application/json")
            .send('{"title":');

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error)
            .toBe("Invalid JSON request body");
    });

    it("should return status 500 when an unexpected error occurs", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockRejectedValueOnce(
                new Error("Database connection failed")
            );

        // Act
        const res = await request(app)
            .get("/api/v1/movies");

        // Assert
        expect(res.status).toBe(500);
        expect(res.body.error)
            .toBe("Internal server error");
    });
});