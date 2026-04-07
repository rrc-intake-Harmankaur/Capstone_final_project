import { Request, Response } from "express";

export const getAllEvents = (req: Request, res: Response) => {
    res.json({ message: "getAllEvents" });
};

export const getEventById = (req: Request, res: Response) => {
    res.json({ message: "getEventById" });
};

export const createEvent = (req: Request, res: Response) => {
    res.json({ message: "createEvent" });
};

export const updateEvent = (req: Request, res: Response) => {
    res.json({ message: "updateEvent" });
};

export const deleteEvent = (req: Request, res: Response) => {
    res.json({ message: "deleteEvent" });
};

export const registerForEvent = (req: Request, res: Response) => {
    res.json({ message: "registerForEvent" });
};
