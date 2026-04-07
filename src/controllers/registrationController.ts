import { Request, Response } from "express";

export const getAllRegistrations = (req: Request, res: Response) => {
    res.json({ message: "getAllRegistrations" });
};

export const cancelRegistration = (req: Request, res: Response) => {
    res.json({ message: "cancelRegistration" });
};
