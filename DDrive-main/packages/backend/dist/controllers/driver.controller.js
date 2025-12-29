"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriverProfile = exports.getNearbyDrivers = void 0;
const tripService_1 = require("../services/tripService");
const getNearbyDrivers = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        const location = {
            lat: parseFloat(lat) || 17.4435,
            lng: parseFloat(lng) || 78.3772
        };
        const drivers = await tripService_1.tripService.getNearbyDrivers(location);
        res.json({ drivers });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch nearby drivers' });
    }
};
exports.getNearbyDrivers = getNearbyDrivers;
const getDriverProfile = async (req, res) => {
    try {
        // For now, return a mock driver profile
        // In production, this would fetch from database based on authenticated driver ID
        const driverProfile = {
            id: 'driver-001',
            name: 'Rajesh Kumar',
            email: 'rajesh.driver@ddrive.com',
            phone: '+91 98765 43210',
            rating: 4.8,
            totalTrips: 1247,
            vehicleType: 'Sedan',
            vehicleModel: 'Swift Dzire',
            vehicleNumber: 'TS 09 EA 1234',
            licenseNumber: 'DL-1420110012345',
            currentLocation: { lat: 17.4435, lng: 78.3772 },
            status: 'online',
            earnings: {
                today: 1250,
                week: 8500,
                month: 32000
            },
            verification: {
                isVerified: true,
                documentsSubmitted: true,
                profileComplete: 100
            }
        };
        res.json(driverProfile);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch driver profile' });
    }
};
exports.getDriverProfile = getDriverProfile;
