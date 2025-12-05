export interface User {
    id: number;
    name: string;
    email: string;
    role: 'rider' | 'driver' | 'admin';
}
