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
    exportTrips
} from '../controllers/tripController';

const router = Router();

// Trip Management
router.post('/', createTrip);
router.get('/:tripId', getTripById);
router.get('/rider/:riderId', getRiderTrips);
router.put('/:tripId/status', updateTripStatus);
router.get('/rider/:riderId/export', exportTrips);
router.post('/:tripId/cancel', cancelTrip);
router.post('/:tripId/rate', rateTrip);
router.get('/:tripId/invoice', generateInvoice);

// Drivers
router.get('/drivers/nearby', getNearbyDrivers);

// Transactions
router.get('/transactions/user/:userId', getUserTransactions);
router.get('/transactions/:txId', getTransactionById);

export default router;
