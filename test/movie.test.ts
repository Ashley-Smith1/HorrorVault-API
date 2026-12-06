import request from "supertest";
import { Movie } from "../src/api/v1/models/interfaces";
import * as movieRepository from "../src/api/v1/repositories/movieRepository";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {}
}));

jest.mock("../src/api/v1/repositories/movieRepository");

import app from "../src/app";

const mockMovie: Movie = {
    id: "movie123",
    title: "Sinister",
    releaseYear: 2012,
    genre: "Supernatural",
    description: "A true crime writer discovers disturbing footage.",
    director: "Scott Derrickson"
};

describe("Movie API", () => {
    it("should return all movies with status 200", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies).mockResolvedValue([mockMovie]);

        // Act
        const res = await request(app).get("/api/v1/movies");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockMovie]);
    });

    it("should return a movie by ID with status 200", async () => {
        // Arrange
        jest.mocked(movieRepository.getMovieById).mockResolvedValue(mockMovie);

        // Act
        const res = await request(app).get("/api/v1/movies/movie123");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(mockMovie);
    });

    it("should return status 404 when movie is not found", async () => {
        // Arrange
        jest.mocked(movieRepository.getMovieById).mockResolvedValue(null);

        // Act
        const res = await request(app).get("/api/v1/movies/invalid123");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Movie not found");
    });

    it("should create a movie with status 201", async () => {
        // Arrange
        jest.mocked(movieRepository.createMovie).mockResolvedValue(mockMovie);

        // Act
        const res = await request(app)
            .post("/api/v1/movies")
            .send({
                title: "Sinister",
                releaseYear: 2012,
                genre: "Supernatural",
                description: "A true crime writer discovers disturbing footage.",
                director: "Scott Derrickson"
            });

        // Assert
        expect(res.status).toBe(201);
        expect(res.body.data).toEqual(mockMovie);
    });
});