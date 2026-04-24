import { Request, Response } from "express";
import { Event } from "../models/eventModel";
import { eventSchema } from "../validations/eventValidation";

let  events: Event[] = [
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
    let filteredEvents = [...events];

    if (req.query.name) {
        filteredEvents = filteredEvents.filter(event =>
            event.name.toLowerCase().includes((req.query.name as string).toLowerCase())
        );
    }

    if (req.query.location) {
        filteredEvents = filteredEvents.filter(event =>
            event.location.toLowerCase().includes((req.query.location as string).toLowerCase())
        );
    }

    if (req.query.sort === "date") {
        filteredEvents.sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
    }

    res.json(filteredEvents);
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
    const { error } = eventSchema.validate(req.body);

if (error) {
    return res.status(400).json({ message: error.details[0].message });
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
    res.json({ message: "Registered for event" });
};
