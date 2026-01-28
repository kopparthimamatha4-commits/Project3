export interface User {
    id: string;
    name: string;
    email: string;
}

export interface Ride {
    id: string;
    origin: string;
    destination: string;
    status: 'pending' | 'active' | 'completed';
}
