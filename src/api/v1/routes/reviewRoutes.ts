import { Router } from "express";
import { getAllReviews, getReviewById, createReview, updateReview, deleteReview } from "../controllers/reviewController";
import { validateRequest } from "../middleware/validate";
import { reviewSchema } from "../schemas/reviewSchema";

const router: Router = Router();

// GET /api/v1/reviews - Get all reviews
router.get("/", getAllReviews);

// GET /api/v1/reviews/:id - Get a specific review
router.get("/:id", getReviewById);

// POST /api/v1/reviews - Create a new review
router.post("/", validateRequest(reviewSchema), createReview);

// PUT /api/v1/reviews/:id - Update a specific review
router.put("/:id", validateRequest(reviewSchema), updateReview);

// DELETE /api/v1/reviews/:id - Delete a specific review
router.delete("/:id", deleteReview);

export default router;