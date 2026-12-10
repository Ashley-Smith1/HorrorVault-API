import { Router } from "express";
import {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
} from "../controllers/reviewController";

import { validateRequest } from "../middleware/validate";
import { reviewSchema } from "../schemas/reviewSchema";
import { authenticate } from "../middleware/authenticate";
import { authorize } from "../middleware/authorize";

const router: Router = Router();

// Public routes
router.get("/", getAllReviews);
router.get("/:id", getReviewById);

// Protected routes
router.post(
    "/",
    authenticate,
    authorize("user", "admin"),
    validateRequest(reviewSchema),
    createReview
);

router.put(
    "/:id",
    authenticate,
    authorize("user", "admin"),
    validateRequest(reviewSchema),
    updateReview
);

router.delete(
    "/:id",
    authenticate,
    authorize("user", "admin"),
    deleteReview
);

export default router;