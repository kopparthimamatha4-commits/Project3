import { Router } from 'express';
import {
    createTrip,
    getTripById,
    getRiderTrips,
    cancelTrip,
    rateTrip,
    getNearbyDrivers,
    getUserTransactions,
    getTransactionById,
    generateInvoice,
    exportTrips,
    driverAcceptTrip,
    driverArrived,
    startRide,
    arrivedAtDestination,
    initiatePayment,
    confirmPayment,
    getSystemState,
    getEstimate,
    getQuote,
    retryTrip,
    rebookTrip
} from '../controllers/tripController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

// State Sync
router.get('/state/:userId', protect, getSystemState);

// Trip Management
// Trip Management
router.post('/', protect, createTrip);
router.post('/estimate', protect, getEstimate);
router.post('/quote', protect, getQuote);

// Specific Rider Routes
router.get('/history', protect, getRiderTrips);
router.get('/rider/:riderId', protect, getRiderTrips);
router.get('/rider/:riderId/export', protect, exportTrips);

// Nearby Drivers
router.get('/drivers/nearby', protect, getNearbyDrivers);

// Parameterized Trip Action Routes
router.get('/:tripId', protect, getTripById);
router.post('/:tripId/driver-accept', protect, authorize('driver', 'admin'), driverAcceptTrip);
router.post('/:tripId/driver-arrived', protect, authorize('driver', 'admin'), driverArrived);
router.post('/:tripId/start', protect, authorize('driver', 'admin'), startRide);
router.post('/:tripId/arrived', protect, authorize('driver', 'admin'), arrivedAtDestination);
router.post('/:tripId/pay', protect, initiatePayment);
router.post('/:tripId/confirm-payment', protect, authorize('driver', 'admin'), confirmPayment);
router.post('/:tripId/cancel', protect, cancelTrip);
router.post('/:tripId/rate', protect, rateTrip);
router.post('/:tripId/retry', protect, retryTrip);
router.post('/:tripId/rebook', protect, rebookTrip);
router.get('/:tripId/invoice', protect, generateInvoice);

// Transactions
router.get('/transactions/user/:userId', protect, getUserTransactions);
router.get('/transactions/:txId', protect, getTransactionById);

export default router;
