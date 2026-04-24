export interface Registration {
    id: string;
    userId: string;
    eventId: string;
    status: 'pending' | 'confirmed' | 'cancelled';
}