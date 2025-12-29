"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tripController_1 = require("../controllers/tripController");
const router = (0, express_1.Router)();
// Trip Management
router.post('/', tripController_1.createTrip);
// Specific routes MUST come before parameterized routes
router.get('/history', tripController_1.getRiderTrips); // Default to user ID 1
router.get('/rider/:riderId', tripController_1.getRiderTrips);
router.get('/rider/:riderId/export', tripController_1.exportTrips);
// Parameterized routes come after
router.get('/:tripId', tripController_1.getTripById);
router.put('/:tripId/status', tripController_1.updateTripStatus);
router.post('/:tripId/accept', tripController_1.acceptDriver);
router.post('/:tripId/driver-accept', tripController_1.driverAcceptTrip);
router.post('/:tripId/cancel', tripController_1.cancelTrip);
router.post('/:tripId/rate', tripController_1.rateTrip);
router.get('/:tripId/invoice', tripController_1.generateInvoice);
// Drivers
router.get('/drivers/nearby', tripController_1.getNearbyDrivers);
// Transactions
router.get('/transactions/user/:userId', tripController_1.getUserTransactions);
router.get('/transactions/:txId', tripController_1.getTransactionById);
exports.default = router;
