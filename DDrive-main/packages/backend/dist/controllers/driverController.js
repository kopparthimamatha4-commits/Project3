"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriversByType = exports.updateDriverAvailability = exports.updateDriverLocation = exports.getAllDrivers = exports.getDriver = exports.getNearbyDrivers = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const driversStore = new jsonStore_1.JsonStore('drivers.json');
const getNearbyDrivers = async (req, res) => {
    try {
        const { latitude, longitude, vehicleType, radius = 10 } = req.query;
        const drivers = await driversStore.read();
        // Filter available drivers
        let availableDrivers = drivers.filter((d) => d.isAvailable && d.isVerified);
        // Filter by vehicle type if specified
        if (vehicleType) {
            availableDrivers = availableDrivers.filter((d) => d.vehicleType === vehicleType);
        }
        // Calculate distance and filter by radius (simplified calculation)
        if (latitude && longitude) {
            availableDrivers = availableDrivers.map((driver) => {
                const lat1 = parseFloat(latitude);
                const lon1 = parseFloat(longitude);
                const lat2 = driver.location.latitude;
                const lon2 = driver.location.longitude;
                // Haversine formula for distance calculation
                const R = 6371; // Earth's radius in km
                const dLat = (lat2 - lat1) * Math.PI / 180;
                const dLon = (lon2 - lon1) * Math.PI / 180;
                const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                        Math.sin(dLon / 2) * Math.sin(dLon / 2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                const distance = R * c;
                return { ...driver, distance: Math.round(distance * 100) / 100 };
            }).filter((d) => d.distance <= parseFloat(radius))
                .sort((a, b) => a.distance - b.distance);
        }
        res.json(availableDrivers);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch nearby drivers' });
    }
};
exports.getNearbyDrivers = getNearbyDrivers;
const getDriver = async (req, res) => {
    try {
        const { driverId } = req.params;
        const drivers = await driversStore.read();
        const driver = drivers.find((d) => d.id === driverId);
        if (!driver) {
            return res.status(404).json({ error: 'Driver not found' });
        }
        res.json(driver);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch driver' });
    }
};
exports.getDriver = getDriver;
const getAllDrivers = async (req, res) => {
    try {
        const drivers = await driversStore.read();
        res.json(drivers);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch drivers' });
    }
};
exports.getAllDrivers = getAllDrivers;
const updateDriverLocation = async (req, res) => {
    try {
        const { driverId } = req.params;
        const { latitude, longitude, address } = req.body;
        const drivers = await driversStore.read();
        const driverIndex = drivers.findIndex((d) => d.id === driverId);
        if (driverIndex === -1) {
            return res.status(404).json({ error: 'Driver not found' });
        }
        drivers[driverIndex].location = {
            latitude,
            longitude,
            address: address || drivers[driverIndex].location.address
        };
        await driversStore.write(drivers);
        res.json(drivers[driverIndex]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update driver location' });
    }
};
exports.updateDriverLocation = updateDriverLocation;
const updateDriverAvailability = async (req, res) => {
    try {
        const { driverId } = req.params;
        const { isAvailable } = req.body;
        const drivers = await driversStore.read();
        const driverIndex = drivers.findIndex((d) => d.id === driverId);
        if (driverIndex === -1) {
            return res.status(404).json({ error: 'Driver not found' });
        }
        drivers[driverIndex].isAvailable = isAvailable;
        await driversStore.write(drivers);
        res.json(drivers[driverIndex]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update driver availability' });
    }
};
exports.updateDriverAvailability = updateDriverAvailability;
const getDriversByType = async (req, res) => {
    try {
        const { vehicleType } = req.params;
        const drivers = await driversStore.read();
        const filteredDrivers = drivers.filter((d) => d.vehicleType === vehicleType && d.isAvailable && d.isVerified);
        res.json(filteredDrivers);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch drivers by type' });
    }
};
exports.getDriversByType = getDriversByType;
