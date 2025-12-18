import { Router } from 'express';
import {
    createTrip,
    getTripById,
    getRiderTrips,
    updateTripStatus,
    cancelTrip,
    rateTrip,
    getNearbyDrivers,
    getUserTransactions,
    getTransactionById,
    generateInvoice,
    exportTrips,
    acceptDriver,
    driverAcceptTrip
} from '../controllers/tripController';

const router = Router();

// Trip Management
router.post('/', createTrip);
// Specific routes MUST come before parameterized routes
router.get('/history', getRiderTrips); // Default to user ID 1
router.get('/rider/:riderId', getRiderTrips);
router.get('/rider/:riderId/export', exportTrips);
// Parameterized routes come after
router.get('/:tripId', getTripById);
router.put('/:tripId/status', updateTripStatus);
router.post('/:tripId/accept', acceptDriver);
router.post('/:tripId/driver-accept', driverAcceptTrip);
router.post('/:tripId/cancel', cancelTrip);
router.post('/:tripId/rate', rateTrip);
router.get('/:tripId/invoice', generateInvoice);

// Drivers
router.get('/drivers/nearby', getNearbyDrivers);

// Transactions
router.get('/transactions/user/:userId', getUserTransactions);
router.get('/transactions/:txId', getTransactionById);

export default router;
