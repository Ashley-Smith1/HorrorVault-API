import { Request } from "express";

export interface AuthenticatedUser {
    uid: string;
    email?: string;
    role: "user" | "admin";
}

export interface AuthenticatedRequest extends Request {
    user?: AuthenticatedUser;
}