import { Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { AuthenticatedRequest } from "../models/authTypes";

export const authenticate = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401).json({
            error: "Authentication token is required"
        });
        return;
    }

    const token = authHeader.substring(7).trim();

    if (!token) {
        res.status(401).json({
            error: "Authentication token is required"
        });
        return;
    }

    try {
        const decodedToken = await auth.verifyIdToken(token, true);

        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email,
            role: decodedToken.role === "admin" ? "admin" : "user"
        };
    } catch (error) {
        res.status(401).json({
            error: "Invalid or expired authentication token"
        });
        return;
    }

    next();
};