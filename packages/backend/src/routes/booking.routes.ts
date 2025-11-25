import { Router } from 'express';
import { createBooking, getBookingStatus } from '../controllers/booking.controller';

const router = Router();

router.post('/create', createBooking);
router.get('/:id/status', getBookingStatus);

export default router;
