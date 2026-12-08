import Joi from "joi";

export const reviewSchema = Joi.object({
    userId: Joi.string().trim().min(1).max(100).required(),
    movieId: Joi.string().trim().min(1).max(100).required(),
    rating: Joi.number().integer().min(1).max(5).required(),
    comment: Joi.string().trim().min(1).max(1000).required(),
    datePosted: Joi.string().isoDate().required(),
});