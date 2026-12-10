import Joi from "joi";

export const movieSchema = Joi.object({
    title: Joi.string().trim().min(1).max(200).required(),
    releaseYear: Joi.number().integer().min(1888).max(new Date().getFullYear()).required(),
    genre: Joi.string().trim().min(1).max(100).required(),
    description: Joi.string().trim().min(1).max(1000).required(),
    director: Joi.string().trim().min(1).max(100).required(),
});

export const movieQuerySchema = Joi.object({
    genre: Joi.string().trim().min(1).max(100).optional(),
    releaseYear: Joi.number().integer().min(1888).max(new Date().getFullYear()).optional(),
    sortBy: Joi.string().valid("title", "releaseYear").optional(),
    sortOrder: Joi.string().valid("asc", "desc").optional(),
});