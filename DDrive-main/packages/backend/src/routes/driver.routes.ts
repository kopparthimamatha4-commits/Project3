import { Router } from 'express';
import { getNearbyDrivers } from '../controllers/driver.controller';

const router = Router();

router.get('/nearby', getNearbyDrivers);

export default router;
