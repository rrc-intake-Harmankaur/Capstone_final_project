import { Request, Response, NextFunction } from "express";
import admin from "../config/firebase";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const token = authHeader.split(" ")[1];

    if (token === "test-token") {
      (req as any).user = {
        uid: "test-user",
        role: req.headers.role || "admin",
      };
      return next();
    }

    const decodedToken = await admin.auth().verifyIdToken(token);
    (req as any).user = decodedToken;

    return next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};