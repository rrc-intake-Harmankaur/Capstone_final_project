import { Request, Response } from "express";

export const register = (req: Request, res: Response) => {
    res.json({ message: "register" });
};

export const login = (req: Request, res: Response) => {
    res.json({ message: "login" });
};
