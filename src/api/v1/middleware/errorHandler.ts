import { Request, Response, NextFunction } from "express";

export const errorHandler = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    if (res.headersSent) {
        next(error);
        return;
    }

    if (error instanceof SyntaxError && "body" in error) {
        res.status(400).json({
            error: "Invalid JSON request body"
        });
        return;
    }

    console.error(error);

    res.status(500).json({
        error: "Internal server error"
    });
};