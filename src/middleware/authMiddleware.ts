import { Request, Response, NextFunction } from "express";

export const authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ message: "Authentication required" });
    }

    next();
};

export const authorizeAdmin = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const role = req.headers.role;

    if (role !== "admin") {
        return res.status(403).json({ message: "Admin access required" });
    }

    next();
};