import { Review } from "../models/interfaces";
import { db } from "../../../config/firebaseConfig";

export const getAllReviews = async (): Promise<Review[]> => {
    const snapshot = await db.collection("reviews").get();
    const reviews: Review[] = [];

    snapshot.forEach((doc) => {
        reviews.push({
            ...doc.data(),
            id: doc.id
        } as Review);
    });

    return reviews;
};

export const getReviewById = async (id: string): Promise<Review | null> => {
    const doc = await db.collection("reviews").doc(id).get();
    if (!doc.exists) {
        return null;
    }
    return {
        ...doc.data(),
        id: doc.id
    } as Review;
};

export const createReview = async (review: Review): Promise<Review> => {
    const docRef = await db.collection("reviews").add(review);
    return {
        ...review,
        id: docRef.id
    } as Review;
};

export const updateReview = async (id: string, review: Review): Promise<Review | null> => {
    const docRef = db.collection("reviews").doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
        return null;
    }
    await docRef.update({ ...review });
    const updatedDoc = await docRef.get();
    return {
        ...updatedDoc.data(),
        id: updatedDoc.id
    } as Review;
};

export const deleteReview = async (id: string): Promise<boolean> => {
    const docRef = db.collection("reviews").doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
        return false;
    }
    await docRef.delete();
    return true;
};