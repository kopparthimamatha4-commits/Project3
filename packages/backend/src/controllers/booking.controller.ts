// REFRESHED CONTROLLER
import { Request, Response } from 'express';
import { tripService } from '../services/tripService';
import { DriverProfile, User } from '../models';
import mongoose from 'mongoose';

export const getEstimate = (req: Request, res: Response) => {
    // Basic estimation based on standard rates
    // In production, this would use a mapping service (Google/OSS)
    res.json({
        distance: '5.2 km',
        duration: '14 mins'
    });
};

export const getQuote = (req: Request, res: Response) => {
    const { distance } = req.body;
    const baseDistance = parseFloat(distance) || 5;

    res.json({
        quotes: [
            { id: 'standard_bike', name: 'Standard Bike', price: Math.round(baseDistance * 15 + 20), time: '3 min' },
            { id: 'standard_car', name: 'Standard Car', price: Math.round(baseDistance * 25 + 50), time: '6 min' },
            { id: 'premium_bike', name: 'Premium Bike', price: Math.round(baseDistance * 20 + 30), time: '2 min' },
            { id: 'premium_car', name: 'Premium Car', price: Math.round(baseDistance * 40 + 80), time: '5 min' }
        ]
    });
};

export const createBooking = async (req: Request, res: Response) => {
    try {
        const { pickup, dropoff, vehicleType } = req.body;
        const userId = (req as any).user?.id;

        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const newTrip = await tripService.requestRide({
            rider: new mongoose.Types.ObjectId(userId),
            pickup: {
                name: pickup.name || pickup.address || 'Unknown',
                address: pickup.address || pickup.name,
                lat: pickup.lat,
                lng: pickup.lng
            },
            dropoff: {
                name: dropoff.name || dropoff.address || 'Unknown',
                address: dropoff.address || dropoff.name,
                lat: dropoff.lat,
                lng: dropoff.lng
            },
            vehicleType: vehicleType,
            fare: req.body.fare || 0, // Should be calculated or passed from quote
            distance: req.body.distance || 5,
            duration: req.body.duration || 15,
            paymentMethod: req.body.paymentMethod || 'wallet'
        });
        res.json({ success: true, booking: { id: newTrip._id, ...newTrip.toJSON() } });
    } catch (error) {
        console.error('Create Booking Error:', error);
        res.status(500).json({ success: false, message: 'Failed to create booking' });
    }
};

export const getBookingStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        let trip = await tripService.getTripById(id);
        if (!trip) return res.status(404).json({ message: 'Not found' });

        // Auto-accept simulation if in development and no driver accepts
        if (trip.status === 'REQUESTED') {
            const elapsed = Date.now() - new Date((trip as any).createdAt).getTime();
            if (elapsed > 10000) { // 10 seconds timeout for simulation
                const bestDriver = await DriverProfile.findOne({ isOnline: true }).populate('userId');
                if (bestDriver) {
                    const user = bestDriver.userId as any;
                    await tripService.acceptRide(id, user._id.toString(), bestDriver);
                    trip = await tripService.getTripById(id);

                }
            }
        }
        res.json(trip);
    } catch (error) {
        console.error('getBookingStatus error:', error);
        res.status(500).json({ message: 'Error fetching status' });
    }
};

export const cancelBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as any).user?.id;
        const role = (req as any).user?.role;

        if (!userId || !role) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const trip = await tripService.cancelTrip(id, userId, role);
        if (trip) return res.json({ success: true, message: 'Cancelled' });
        res.status(404).json({ message: 'Not found' });
    } catch (error: any) {
        res.status(500).json({ message: error.message || 'Error cancelling' });
    }
};

export const completeBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const trip = await tripService.updateTripStatus(id, 'PAYMENT_COMPLETED');
        if (trip) return res.json({ success: true, message: 'Completed' });
        res.status(404).json({ message: 'Not found' });
    } catch (error) {
        res.status(500).json({ message: 'Error completing' });
    }
};

