import { Request, Response } from "express";
import { Registration } from "../models/registrationModel";

let registrations: Registration[] = [
    {
        id: "1",
        userId: "user1",
        eventId: "1",
        status: "confirmed"
    }
];

export const getAllRegistrations = (req: Request, res: Response) => {
    res.json(registrations);
};

export const cancelRegistration = (req: Request, res: Response) => {
    const index = registrations.findIndex(r => r.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Registration not found" });
    }
    registrations.splice(index, 1);
    res.status(204).send();
};
