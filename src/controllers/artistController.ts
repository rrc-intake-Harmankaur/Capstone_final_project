import { Request, Response } from "express";
import { Artist } from "../models/artistModel";

let artists: Artist[] = [
    {
        id: "1",
        name: "Artist One",
        bio: "A talented musician",
        pastShows: ["Show A", "Show B"],
        genre: "Rock"
    }
];

export const getAllArtists = (req: Request, res: Response) => {
    res.json(artists);
};

export const getArtistById = (req: Request, res: Response) => {
    const artist = artists.find(a => a.id === req.params.id);
    if (!artist) {
        return res.status(404).json({ message: "Artist not found" });
    }
    res.json(artist);
};

export const createArtist = (req: Request, res: Response) => {
    const { name, bio, pastShows, genre } = req.body;
    if (!name) {
        return res.status(400).json({ message: "Name is required" });
    }
    const newArtist: Artist = {
        id: (artists.length + 1).toString(),
        name,
        bio,
        pastShows,
        genre
    };
    artists.push(newArtist);
    res.status(201).json(newArtist);
};

export const updateArtist = (req: Request, res: Response) => {
    const artist = artists.find(a => a.id === req.params.id);
    if (!artist) {
        return res.status(404).json({ message: "Artist not found" });
    }
    const { name, bio, pastShows, genre } = req.body;
    if (name) artist.name = name;
    if (bio) artist.bio = bio;
    if (pastShows) artist.pastShows = pastShows;
    if (genre) artist.genre = genre;
    res.json(artist);
};

export const deleteArtist = (req: Request, res: Response) => {
    const index = artists.findIndex(a => a.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Artist not found" });
    }
    artists.splice(index, 1);
    res.status(204).send();
};
