// REFRESHED CONTROLLER
import { Request, Response } from 'express';
import { tripService } from '../services/tripService';
import mongoose from 'mongoose';

// --- Mock Drivers pool for simulation ---
const MOCK_DRIVERS = [
    { id: new mongoose.Types.ObjectId(), name: 'Rajesh Kumar', vehicle: 'Toyota Etios', plate: 'TS09 EA 4521', rating: 4.8, phone: '+919876543210', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: new mongoose.Types.ObjectId(), name: 'Suresh Reddy', vehicle: 'Maruti Dzire', plate: 'TS07 UB 1234', rating: 4.6, phone: '+919876543211', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
    { id: new mongoose.Types.ObjectId(), name: 'Ahmed Khan', vehicle: 'Hyundai Xcent', plate: 'TS10 XY 9876', rating: 4.9, phone: '+919876543212', image: 'https://randomuser.me/api/portraits/men/55.jpg' },
];

export const getEstimate = (req: Request, res: Response) => {
    // Mocking distance and ETA based on some random logic or fixed for now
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
        const { pickup, dropoff, vehicleType, userId } = req.body;
        const newTrip = await tripService.requestRide({
            rider: new mongoose.Types.ObjectId(userId),
            pickup: {
                name: pickup.name || pickup.address || 'Unknown',
                address: pickup.name || pickup.address,
                lat: pickup.lat,
                lng: pickup.lng
            },
            dropoff: {
                name: dropoff.name || dropoff.address || 'Unknown',
                address: dropoff.name || dropoff.address,
                lat: dropoff.lat,
                lng: dropoff.lng
            },
            vehicleType: vehicleType,
            fare: vehicleType === 'two_wheeler' ? 90 : 220,
            distance: 5.5,
            duration: 15,
            paymentMethod: 'wallet'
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

        if (trip.status === 'REQUESTED') {
            const elapsed = Date.now() - new Date(trip.createdAt).getTime();
            if (elapsed > 4000) {
                const driverInfo = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];
                const updatedTrip = await tripService.updateTripStatus(id, 'DRIVER_ACCEPTED');
                const response = { ...updatedTrip?.toJSON(), driver: driverInfo, status: 'DRIVER_ACCEPTED' };
                return res.json(response);
            }
        }
        res.json(trip);
    } catch (error) {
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
