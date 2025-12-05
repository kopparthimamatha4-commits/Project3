import { Request, Response } from 'express';
import { tripService } from '../services/tripService';

export const createTrip = async (req: Request, res: Response) => {
    try {
        const { riderId, pickup, dropoff, vehicleType, fare, distance, duration, paymentMethod } = req.body;

        const trip = await tripService.createTrip({
            riderId: riderId || '1',
            pickup,
            dropoff,
            vehicleType,
            fare,
            distance,
            duration,
            paymentMethod
        });

        res.status(201).json(trip);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getTripById = async (req: Request, res: Response) => {
    try {
        const tripId = req.params.tripId;
        const trip = await tripService.getTripById(tripId);

        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }

        res.json(trip);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getRiderTrips = async (req: Request, res: Response) => {
    try {
        const riderId = req.params.riderId || '1';
        const trips = await tripService.getTripsByRider(riderId);

        res.json(trips);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateTripStatus = async (req: Request, res: Response) => {
    try {
        const tripId = req.params.tripId;
        const { status } = req.body;

        const trip = await tripService.updateTripStatus(tripId, status);

        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }

        res.json(trip);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const cancelTrip = async (req: Request, res: Response) => {
    try {
        const tripId = req.params.tripId;
        const trip = await tripService.cancelTrip(tripId);

        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }

        res.json(trip);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const rateTrip = async (req: Request, res: Response) => {
    try {
        const tripId = req.params.tripId;
        const { rating } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }

        const trip = await tripService.rateTrip(tripId, rating);

        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }

        res.json(trip);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getNearbyDrivers = async (req: Request, res: Response) => {
    try {
        const { lat, lng } = req.query;

        if (!lat || !lng) {
            return res.status(400).json({ error: 'Location coordinates required' });
        }

        const drivers = await tripService.getNearbyDrivers({
            lat: parseFloat(lat as string),
            lng: parseFloat(lng as string)
        });

        res.json(drivers);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getUserTransactions = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const transactions = await tripService.getTransactionsByUser(userId);

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getTransactionById = async (req: Request, res: Response) => {
    try {
        const txId = req.params.txId;
        const transaction = await tripService.getTransactionById(txId);

        if (!transaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        res.json(transaction);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
