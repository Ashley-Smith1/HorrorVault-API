import { Router} from "express";
import { getAllReviews, getReviewById, createReview } from "../controllers/reviewController";

const router: Router = Router();

router.get("/", getAllReviews);
router.get("/:id", getReviewById);
router.post("/", createReview);

export default router;