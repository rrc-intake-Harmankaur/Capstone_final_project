import { Request, Response } from "express";

export const getAllArtists = (req: Request, res: Response) => {
    res.json({ message: "getAllArtists" });
};

export const getArtistById = (req: Request, res: Response) => {
    res.json({ message: "getArtistById" });
};

export const createArtist = (req: Request, res: Response) => {
    res.json({ message: "createArtist" });
};

export const updateArtist = (req: Request, res: Response) => {
    res.json({ message: "updateArtist" });
};

export const deleteArtist = (req: Request, res: Response) => {
    res.json({ message: "deleteArtist" });
};
