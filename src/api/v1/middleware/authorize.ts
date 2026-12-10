import { Response, NextFunction } from "express";
import { AuthenticatedRequest, AuthenticatedUser } from "../models/authTypes";

export const authorize = (...allowedRoles: AuthenticatedUser["role"][]) => {
    return (
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction
    ): void => {
        if (!req.user) {
            res.status(401).json({
                error: "Authentication required"
            });
            return;
        }

        if (!allowedRoles.includes(req.user.role)) {
            res.status(403).json({
                error: "Insufficient permissions"
            });
            return;
        }

        next();
    };
};