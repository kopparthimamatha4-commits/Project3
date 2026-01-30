import { Request, Response } from 'express';
import { tripService } from '../services/tripService';

export const getNearbyDrivers = async (req: Request, res: Response) => {
    try {
        const { lat, lng } = req.query;
        const location = {
            lat: parseFloat(lat as string) || 17.4435,
            lng: parseFloat(lng as string) || 78.3772
        };
        const drivers = await tripService.getNearbyDrivers(location);
        res.json({ drivers });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch nearby drivers' });
    }
};

import { userService } from '../services/userService';

export const getDriverProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Unauthorized' });
        }

        const user = await userService.findUserById(userId);
        if (!user) {
            return res.status(404).json({ error: 'Driver not found' });
        }

        // map to expected format or return user
        // We preserve the existing structure for frontend compatibility, but inject real user data
        const driverProfile = {
            id: (user as any)._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            rating: user.rating || 5.0,
            totalTrips: 0, // TODO: Fetch from TripService
            vehicleType: user.vehicleType || 'Sedan',
            vehicleModel: user.vehicleModel || 'Unknown',
            vehicleNumber: user.vehicleNumber || 'Unknown',
            licenseNumber: user.licenseNumber || '',
            experience: user.experience || '',
            currentLocation: { lat: 17.4435, lng: 78.3772 }, // TODO: Real location
            status: (user as any).isOnline ? 'online' : 'offline',
            earnings: {
                today: 0,
                week: 0,
                month: 0
            },
            verification: {
                isVerified: true,
                documentsSubmitted: true,
                profileComplete: 80
            },
            city: user.city
        };

        res.json(driverProfile);
    } catch (error) {
        console.error("Get Driver Profile Error", error);
        res.status(500).json({ error: 'Failed to fetch driver profile' });
    }
};
