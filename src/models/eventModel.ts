export interface Event {
    id: string;
    name: string;
    date: string;
    location: string;
    capacity: number;
    artistId: string;
    description?: string;
}