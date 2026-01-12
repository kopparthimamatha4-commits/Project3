import { Router } from 'express';
import { createBooking, getBookingStatus, getQuote, cancelBooking, completeBooking } from '../controllers/booking.controller';

const router = Router();

router.post('/quote', getQuote);
router.post('/create', createBooking);
router.get('/:id/status', getBookingStatus);
router.post('/:id/cancel', cancelBooking);
router.post('/:id/complete', completeBooking);

export default router;
