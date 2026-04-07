import { Request, Response } from "express";
import { Event } from "../models/eventModel";

let events: Event[] = [
    {
        id: "1",
        name: "Concert A",
        date: "2024-05-01",
        location: "Venue A",
        capacity: 100,
        artistId: "1",
        description: "A great concert"
    }
];

export const getAllEvents = (req: Request, res: Response) => {
    res.json(events);
};

export const getEventById = (req: Request, res: Response) => {
    const event = events.find(e => e.id === req.params.id);
    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
};

export const createEvent = (req: Request, res: Response) => {
    const { name, date, location, capacity, artistId, description } = req.body;
    if (!name || !date || !location || !capacity || !artistId) {
        return res.status(400).json({ message: "Missing required fields" });
    }
    const newEvent: Event = {
        id: (events.length + 1).toString(),
        name,
        date,
        location,
        capacity: Number(capacity),
        artistId,
        description
    };
    events.push(newEvent);
    res.status(201).json(newEvent);
};

export const updateEvent = (req: Request, res: Response) => {
    const event = events.find(e => e.id === req.params.id);
    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }
    const { name, date, location, capacity, artistId, description } = req.body;
    if (name) event.name = name;
    if (date) event.date = date;
    if (location) event.location = location;
    if (capacity) event.capacity = Number(capacity);
    if (artistId) event.artistId = artistId;
    if (description) event.description = description;
    res.json(event);
};

export const deleteEvent = (req: Request, res: Response) => {
    const index = events.findIndex(e => e.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Event not found" });
    }
    events.splice(index, 1);
    res.status(204).send();
};

export const registerForEvent = (req: Request, res: Response) => {
    const event = events.find(e => e.id === req.params.id);
    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }
    // Simple registration logic: just return success
    res.json({ message: "Registered for event" });
};
