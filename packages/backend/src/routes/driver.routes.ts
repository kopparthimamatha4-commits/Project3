import { Router } from 'express';
import { getNearbyDrivers, getDriverProfile } from '../controllers/driver.controller';
import { getTripHistory, updateDriverStatus, getDriverStatus } from '../controllers/driver.controller.new';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/nearby', getNearbyDrivers);
router.get('/profile', authenticateToken, getDriverProfile);

// Trip History
router.get('/trips/:driverId/history', getTripHistory);

// Driver Status (Online/Offline)
router.get('/status/:driverId', getDriverStatus);
router.put('/status/:driverId', updateDriverStatus);

export default router;
