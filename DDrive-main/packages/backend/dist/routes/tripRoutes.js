"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tripController_1 = require("../controllers/tripController");
const router = (0, express_1.Router)();
// Trip Management
router.post('/', tripController_1.createTrip);
router.get('/:tripId', tripController_1.getTripById);
router.get('/rider/:riderId', tripController_1.getRiderTrips);
router.put('/:tripId/status', tripController_1.updateTripStatus);
router.post('/:tripId/cancel', tripController_1.cancelTrip);
router.post('/:tripId/rate', tripController_1.rateTrip);
// Drivers
router.get('/drivers/nearby', tripController_1.getNearbyDrivers);
// Transactions
router.get('/transactions/user/:userId', tripController_1.getUserTransactions);
router.get('/transactions/:txId', tripController_1.getTransactionById);
exports.default = router;
