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

    it("should return status 400 when movie title is missing", async () => {
        // Arrange
        const invalidMovie = {
            releaseYear: 2012,
            genre: "Supernatural",
            description: "A true crime writer discovers disturbing footage.",
            director: "Scott Derrickson"
            };

        // Act
        const res = await request(app)
            .post("/api/v1/movies")
            .send(invalidMovie);

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe('"title" is required');
        expect(movieRepository.createMovie).not.toHaveBeenCalled();
        });

    it("should update a movie with status 200", async () => {
        // Arrange
        const updatedMovie: Movie = {
            ...mockMovie,
            genre: "psychological horror"
        };
        jest.mocked(movieRepository.updateMovie).mockResolvedValue(updatedMovie);
        // Act
        const res = await request(app)
            .put("/api/v1/movies/movie123")
            .send({
                title: "Sinister",
                releaseYear: 2012,
                genre: "psychological horror",
                description: "A true crime writer discovers disturbing footage.",
                director: "Scott Derrickson"
            });

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual(updatedMovie);
        });

    it("should return status 404 when updating a movie that does not exist", async () => {
        // Arrange
        jest.mocked(movieRepository.updateMovie).mockResolvedValue(null);

        // Act
        const res = await request(app)
            .put("/api/v1/movies/invalid123")
            .send({
                title: "Sinister",
                releaseYear: 2012,
                genre: "psychological horror",
                description: "A true crime writer discovers disturbing footage.",
                director: "Scott Derrickson"
            });

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Movie not found");
    });
        
    it("should delete a movie with status 204", async () => {
        // Arrange
        jest.mocked(movieRepository.deleteMovie).mockResolvedValue(true);

        // Act
        const res = await request(app).delete("/api/v1/movies/movie123");

        // Assert
        expect(res.status).toBe(204);
        expect(res.text).toBe("");
        expect(movieRepository.deleteMovie).toHaveBeenCalledWith("movie123");
        });

    it("should return status 404 when deleting a movie that does not exist", async () => {
        // Arrange
        jest.mocked(movieRepository.deleteMovie).mockResolvedValue(false);

        // Act
        const res = await request(app).delete("/api/v1/movies/invalid123");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Movie not found");
        expect(movieRepository.deleteMovie).toHaveBeenCalledWith("invalid123");
        });

});
