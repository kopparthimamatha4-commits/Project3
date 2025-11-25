import { Request, Response } from 'express';

export const createBooking = (req: Request, res: Response) => {
    res.json({ id: 'booking-123', status: 'pending', driverId: null });
};

export const getBookingStatus = (req: Request, res: Response) => {
    res.json({ id: req.params.id, status: 'assigned', driver: { id: 2, name: 'Driver John', lat: 40.7128, lng: -74.0060 } });
};
