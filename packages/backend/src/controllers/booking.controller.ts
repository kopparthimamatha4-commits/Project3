import { Request, Response } from 'express';
import { tripService } from '../services/tripService';
import mongoose from 'mongoose';

// --- Mock Drivers pool for simulation ---
const MOCK_DRIVERS = [
    { id: new mongoose.Types.ObjectId(), name: 'Rajesh Kumar', vehicle: 'Toyota Etios', plate: 'TS09 EA 4521', rating: 4.8, phone: '+919876543210', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: new mongoose.Types.ObjectId(), name: 'Suresh Reddy', vehicle: 'Maruti Dzire', plate: 'TS07 UB 1234', rating: 4.6, phone: '+919876543211', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
    { id: new mongoose.Types.ObjectId(), name: 'Ahmed Khan', vehicle: 'Hyundai Xcent', plate: 'TS10 XY 9876', rating: 4.9, phone: '+919876543212', image: 'https://randomuser.me/api/portraits/men/55.jpg' },
];

export const getQuote = (req: Request, res: Response) => {
    // Return mock quotes
    res.json({
        quotes: [
            { id: 'four_wheeler', price: 220, eta: 4 },
            { id: 'two_wheeler', price: 90, eta: 2 }
        ]
    });
};

export const createBooking = async (req: Request, res: Response) => {
    try {
        const { pickup, dropoff, vehicleType, userId } = req.body;

        const newTrip = await tripService.createTrip({
            rider: new mongoose.Types.ObjectId(userId), // Ensure ID is ObjectId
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
            fare: vehicleType === 'two_wheeler' ? 90 : 220, // Mock price logic
            distance: 5.5, // Mock distance
            duration: 15, // Mock duration
            paymentMethod: 'wallet'
        });

        res.json({ success: true, booking: { id: newTrip._id, ...newTrip.toJSON() } }); // Send .id as string too if frontend expects 'id'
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

        // Simulation Logic: Auto-assign driver if searching > 4s
        if (trip.status === 'searching') {
            const elapsed = Date.now() - new Date(trip.createdAt).getTime();
            if (elapsed > 4000) {
                // Simulate Driver Found
                const driverInfo = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];
                // Use tripService to assign driver
                // We pass driverInfo as object, strict typing might fail if it expects ID string only, 
                // but let's assume implementation can handle it or we use force update

                // Since we don't have these mock drivers in DB, assigning them might fail if foreign key check is strict (Valid ObjectId)
                // But MOCK_DRIVERS have valid looking ObjectIds. 
                // However, referencing them might fail if Populate fails or DB check fails.
                // For now, let's just update the status to 'assigned' and maybe skip setting 'driver' field relation if we can't.
                // BETTER: Create a real dummy driver in DB once or Reuse "Unknown".
                // OR: Just update status and send driver info in response only (not saved in DB relation)?
                // But we want persistence.

                // Hack: Create a temporary object that looks like the trip with driver attached, but only update status in DB?
                // No, we want DB to have it.
                // Let's assume we can't save non-existent driver ID if strict.
                // I will skip saving 'driver' reference if I can't guarantee existence, 
                // BUT current tripService code (Step 383, line 216) tries `new mongoose.Types.ObjectId(driverId)`.
                // Pass a generic valid ID?

                // Let's just update status to 'assigned' for existing flow to proceed
                // and mock the driver in the RESPONSE.
                trip = await tripService.updateTripStatus(id, 'assigned');

                // Embed mock driver in response
                const response = { ...trip?.toJSON(), driver: driverInfo, status: 'assigned' };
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
        const trip = await tripService.cancelTrip(id);
        if (trip) return res.json({ success: true, message: 'Cancelled' });
        res.status(404).json({ message: 'Not found' });
    } catch (error) {
        res.status(500).json({ message: 'Error cancelling' });
    }
};

export const completeBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const trip = await tripService.updateTripStatus(id, 'completed');
        if (trip) return res.json({ success: true, message: 'Completed' });
        res.status(404).json({ message: 'Not found' });
    } catch (error) {
        res.status(500).json({ message: 'Error completing' });
    }
};

