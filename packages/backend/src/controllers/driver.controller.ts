import { Request, Response } from 'express';

export const getNearbyDrivers = (req: Request, res: Response) => {
    res.json([
        { id: 1, name: 'Driver A', lat: 40.7128, lng: -74.0060 },
        { id: 2, name: 'Driver B', lat: 40.7138, lng: -74.0070 },
    ]);
};
