"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionById = exports.getUserTransactions = exports.getNearbyDrivers = exports.rateTrip = exports.cancelTrip = exports.updateTripStatus = exports.getRiderTrips = exports.getTripById = exports.createTrip = void 0;
const tripService_1 = require("../services/tripService");
const createTrip = async (req, res) => {
    try {
        const { riderId, pickup, dropoff, vehicleType, fare, distance, duration, paymentMethod } = req.body;
        const trip = await tripService_1.tripService.createTrip({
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
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.createTrip = createTrip;
const getTripById = async (req, res) => {
    try {
        const tripId = req.params.tripId;
        const trip = await tripService_1.tripService.getTripById(tripId);
        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }
        res.json(trip);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getTripById = getTripById;
const getRiderTrips = async (req, res) => {
    try {
        const riderId = req.params.riderId || '1';
        const trips = await tripService_1.tripService.getTripsByRider(riderId);
        res.json(trips);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getRiderTrips = getRiderTrips;
const updateTripStatus = async (req, res) => {
    try {
        const tripId = req.params.tripId;
        const { status } = req.body;
        const trip = await tripService_1.tripService.updateTripStatus(tripId, status);
        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }
        res.json(trip);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.updateTripStatus = updateTripStatus;
const cancelTrip = async (req, res) => {
    try {
        const tripId = req.params.tripId;
        const trip = await tripService_1.tripService.cancelTrip(tripId);
        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }
        res.json(trip);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.cancelTrip = cancelTrip;
const rateTrip = async (req, res) => {
    try {
        const tripId = req.params.tripId;
        const { rating } = req.body;
        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 1 and 5' });
        }
        const trip = await tripService_1.tripService.rateTrip(tripId, rating);
        if (!trip) {
            return res.status(404).json({ error: 'Trip not found' });
        }
        res.json(trip);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.rateTrip = rateTrip;
const getNearbyDrivers = async (req, res) => {
    try {
        const { lat, lng } = req.query;
        if (!lat || !lng) {
            return res.status(400).json({ error: 'Location coordinates required' });
        }
        const drivers = await tripService_1.tripService.getNearbyDrivers({
            lat: parseFloat(lat),
            lng: parseFloat(lng)
        });
        res.json(drivers);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getNearbyDrivers = getNearbyDrivers;
const getUserTransactions = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const transactions = await tripService_1.tripService.getTransactionsByUser(userId);
        res.json(transactions);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getUserTransactions = getUserTransactions;
const getTransactionById = async (req, res) => {
    try {
        const txId = req.params.txId;
        const transaction = await tripService_1.tripService.getTransactionById(txId);
        if (!transaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }
        res.json(transaction);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getTransactionById = getTransactionById;
