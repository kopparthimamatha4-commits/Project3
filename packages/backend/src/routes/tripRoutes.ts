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
    getQuote
} from '../controllers/tripController';

const router = Router();

// State Sync
router.get('/state/:userId', getSystemState);

// Trip Management
// Trip Management
router.post('/', createTrip);
router.post('/estimate', getEstimate);
router.post('/quote', getQuote);

// Specific Rider Routes
router.get('/history', getRiderTrips);
router.get('/rider/:riderId', getRiderTrips);
router.get('/rider/:riderId/export', exportTrips);

// Nearby Drivers
router.get('/drivers/nearby', getNearbyDrivers);

// Parameterized Trip Action Routes
router.get('/:tripId', getTripById);
router.post('/:tripId/driver-accept', driverAcceptTrip);
router.post('/:tripId/driver-arrived', driverArrived);
router.post('/:tripId/start', startRide);
router.post('/:tripId/arrived', arrivedAtDestination);
router.post('/:tripId/pay', initiatePayment);
router.post('/:tripId/confirm-payment', confirmPayment);
router.post('/:tripId/cancel', cancelTrip);
router.post('/:tripId/rate', rateTrip);
router.get('/:tripId/invoice', generateInvoice);

// Transactions
router.get('/transactions/user/:userId', getUserTransactions);
router.get('/transactions/:txId', getTransactionById);

export default router;
