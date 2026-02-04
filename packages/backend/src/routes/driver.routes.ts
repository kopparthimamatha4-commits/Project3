import { Router } from 'express';
import {
    getNearbyDrivers,
    getDriverProfile,
    getTripHistory,
    updateDriverStatus,
    getDriverStatus,
    uploadDriverDocument
} from '../controllers/driver.controller';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

// Public route (for riders to find drivers)
router.get('/nearby', getNearbyDrivers);

// Protected driver routes
router.use(protect);
router.use(authorize('driver'));

// Profile
router.get('/profile', getDriverProfile);
router.put('/profile', getDriverProfile); // TODO: Add updateDriverProfile

// Trip History
router.get('/trips/history', getTripHistory);

// Driver Status (Online/Offline)
router.get('/status', getDriverStatus);
router.put('/status', updateDriverStatus);

// Location update
router.put('/location', updateDriverStatus); // TODO: Add updateDriverLocation

import { upload } from '../config/cloudinary';
// ...
// Documents
router.post('/documents/upload', upload.single('document'), uploadDriverDocument);

export default router;
