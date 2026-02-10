import { Router } from 'express';
import { createBooking, getBookingStatus, getQuote, cancelBooking, completeBooking, getEstimate } from '../controllers/booking.controller';

const router = Router();

router.post('/estimate', getEstimate);
router.post('/quote', getQuote);
router.post('/create', createBooking);
router.get('/:id/status', getBookingStatus);
router.post('/:id/cancel', cancelBooking);
router.post('/:id/complete', completeBooking);

export default router;
