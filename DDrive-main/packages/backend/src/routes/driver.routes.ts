import { Router } from 'express';
import { getNearbyDrivers, getDriverProfile } from '../controllers/driver.controller';

const router = Router();

router.get('/nearby', getNearbyDrivers);
router.get('/profile', getDriverProfile);

export default router;
