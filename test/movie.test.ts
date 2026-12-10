import request from "supertest";
import { Movie } from "../src/api/v1/models/interfaces";
import * as movieRepository from "../src/api/v1/repositories/movieRepository";
import { auth } from "../src/config/firebaseConfig";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {
        verifyIdToken: jest.fn()
    }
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

const mockMovie2: Movie = {
    id: "movie456",
    title: "The Conjuring",
    releaseYear: 2013,
    genre: "Supernatural",
    description: "A family experiences paranormal activity.",
    director: "James Wan"
};

const mockMovie3: Movie = {
    id: "movie789",
    title: "Halloween",
    releaseYear: 1978,
    genre: "Slasher",
    description: "A masked killer returns to his hometown.",
    director: "John Carpenter"
};

const mockMovies: Movie[] = [
    mockMovie,
    mockMovie2,
    mockMovie3
];

const mockAdmin = {
    uid: "admin123",
    email: "admin@example.com",
    role: "admin"
} as unknown as Awaited<ReturnType<typeof auth.verifyIdToken>>;

const mockUser = {
    uid: "user123",
    email: "user@example.com",
    role: "user"
} as unknown as Awaited<ReturnType<typeof auth.verifyIdToken>>;

beforeEach(() => {
    jest.mocked(auth.verifyIdToken)
        .mockReset()
        .mockResolvedValue(mockAdmin);
});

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
            .set("Authorization", "Bearer admin-token")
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
            .set("Authorization", "Bearer admin-token")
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
            .set("Authorization", "Bearer admin-token")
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
            .set("Authorization", "Bearer admin-token")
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
        const res = await request(app)
            .delete("/api/v1/movies/movie123")
            .set("Authorization", "Bearer admin-token");

        // Assert
        expect(res.status).toBe(204);
        expect(res.text).toBe("");
        expect(movieRepository.deleteMovie).toHaveBeenCalledWith("movie123");
        });

    it("should return status 404 when deleting a movie that does not exist", async () => {
        // Arrange
        jest.mocked(movieRepository.deleteMovie).mockResolvedValue(false);

        // Act
        const res = await request(app)
            .delete("/api/v1/movies/invalid123")
            .set("Authorization", "Bearer admin-token");

        // Assert
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Movie not found");
        expect(movieRepository.deleteMovie).toHaveBeenCalledWith("invalid123");
        });

        it("should filter movies by genre with status 200", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?genre=Supernatural");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockMovie, mockMovie2]);
    });

    it("should filter movies by genre regardless of case", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?genre=supernatural");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockMovie, mockMovie2]);
    });

    it("should filter movies by release year with status 200", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?releaseYear=2012");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockMovie]);
    });

    it("should sort movies alphabetically by title", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?sortBy=title");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([
            mockMovie3,
            mockMovie,
            mockMovie2
        ]);
    });

    it("should sort movies by release year in ascending order", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?sortBy=releaseYear&sortOrder=asc");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([
            mockMovie3,
            mockMovie,
            mockMovie2
        ]);
    });

    it("should sort movies by release year in descending order", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?sortBy=releaseYear&sortOrder=desc");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([
            mockMovie2,
            mockMovie,
            mockMovie3
        ]);
    });

    it("should filter movies by genre and release year", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?genre=Supernatural&releaseYear=2012");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([mockMovie]);
    });

    it("should return an empty array when no movies match", async () => {
        // Arrange
        jest.mocked(movieRepository.getAllMovies)
            .mockResolvedValue([...mockMovies]);

        // Act
        const res = await request(app)
            .get("/api/v1/movies?genre=Comedy");

        // Assert
        expect(res.status).toBe(200);
        expect(res.body.data).toEqual([]);
    });

    it("should return status 400 when release year filter is invalid", async () => {
        // Act
        const res = await request(app)
            .get("/api/v1/movies?releaseYear=1800");

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe(
            '"releaseYear" must be greater than or equal to 1888'
        );
        expect(movieRepository.getAllMovies).not.toHaveBeenCalled();
    });

    it("should return status 400 when sorting field is invalid", async () => {
        // Act
        const res = await request(app)
            .get("/api/v1/movies?sortBy=director");

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe(
            '"sortBy" must be one of [title, releaseYear]'
        );
        expect(movieRepository.getAllMovies).not.toHaveBeenCalled();
    });

    it("should return status 400 when sorting order is invalid", async () => {
        // Act
        const res = await request(app)
            .get("/api/v1/movies?sortBy=title&sortOrder=random");

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBe(
            '"sortOrder" must be one of [asc, desc]'
        );
        expect(movieRepository.getAllMovies).not.toHaveBeenCalled();
    });

    it("should return status 401 when authentication token is missing", async () => {
        const res = await request(app)
            .post("/api/v1/movies");

        expect(res.status).toBe(401);
        expect(res.body.error).toBe("Authentication token is required");
        expect(movieRepository.createMovie).not.toHaveBeenCalled();
    });

    it("should return status 401 when authentication token is invalid", async () => {
        jest.mocked(auth.verifyIdToken)
            .mockRejectedValue(new Error("Invalid token"));

        const res = await request(app)
            .post("/api/v1/movies")
            .set("Authorization", "Bearer invalid-token");

        expect(res.status).toBe(401);
        expect(res.body.error).toBe("Invalid or expired authentication token");
        expect(movieRepository.createMovie).not.toHaveBeenCalled();
    });

    it("should return status 401 when authentication token is expired", async () => {
        jest.mocked(auth.verifyIdToken)
            .mockRejectedValue(new Error("Expired token"));

        const res = await request(app)
            .post("/api/v1/movies")
            .set("Authorization", "Bearer expired-token");

        expect(res.status).toBe(401);
        expect(res.body.error).toBe("Invalid or expired authentication token");
        expect(movieRepository.createMovie).not.toHaveBeenCalled();
    });

    it("should return status 401 when Bearer token is empty", async () => {
        const res = await request(app)
            .post("/api/v1/movies")
            .set("Authorization", "Bearer ");

        expect(res.status).toBe(401);
        expect(res.body.error).toBe("Authentication token is required");
        expect(movieRepository.createMovie).not.toHaveBeenCalled();
    });

    it("should prevent regular users from creating movies", async () => {
        jest.mocked(auth.verifyIdToken)
            .mockResolvedValue(mockUser);

        const res = await request(app)
            .post("/api/v1/movies")
            .set("Authorization", "Bearer user-token");

        expect(res.status).toBe(403);
        expect(res.body.error).toBe("Insufficient permissions");
        expect(movieRepository.createMovie).not.toHaveBeenCalled();
    });

    it("should prevent regular users from updating movies", async () => {
        jest.mocked(auth.verifyIdToken)
            .mockResolvedValue(mockUser);

        const res = await request(app)
            .put("/api/v1/movies/movie123")
            .set("Authorization", "Bearer user-token");

        expect(res.status).toBe(403);
        expect(res.body.error).toBe("Insufficient permissions");
        expect(movieRepository.updateMovie).not.toHaveBeenCalled();
    });

    it("should prevent regular users from deleting movies", async () => {
        jest.mocked(auth.verifyIdToken)
            .mockResolvedValue(mockUser);

        const res = await request(app)
            .delete("/api/v1/movies/movie123")
            .set("Authorization", "Bearer user-token");

        expect(res.status).toBe(403);
        expect(res.body.error).toBe("Insufficient permissions");
        expect(movieRepository.deleteMovie).not.toHaveBeenCalled();
    });
});