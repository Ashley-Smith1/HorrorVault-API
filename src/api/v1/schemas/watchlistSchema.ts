import Joi from "joi";

export const watchlistSchema = Joi.object({
    userId: Joi.string().trim().min(1).max(100).required(),
    movieId: Joi.string().trim().min(1).max(100).required(),
    status: Joi.string().valid("Watched", "Watching", "To Watch").required(),
    dateAdded: Joi.string().isoDate().required(),
});