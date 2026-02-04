import { Router } from 'express';
import { upload } from '../config/cloudinary'; // Use Cloudinary config
import { protect } from '../middleware/authMiddleware';

import {
    getUserProfile,
    updateUserProfile,
    getSavedPlaces,
    addSavedPlace,
    removeSavedPlace,
    getPaymentMethods,
    addPaymentMethod,
    removePaymentMethod,
    addMoneyToWallet,
    addVehicle,
    updateVehicle,
    removeVehicle,
    updatePreferences,
    getUserNotifications,
    getUserWallet
} from '../controllers/userController';

const router = Router();

const vehicleUploads = upload.fields([
    { name: 'rc', maxCount: 1 },
    { name: 'image', maxCount: 1 }
]);
const profileUpload = upload.single('profileImage');

// Apply auth middleware to all user routes
router.use(protect);

// Profile
router.get('/:userId/profile', getUserProfile);
router.put('/:userId/profile', profileUpload, updateUserProfile);

// Notifications
router.get('/:userId/notifications', getUserNotifications);

// Saved Places
router.get('/:userId/saved-places', getSavedPlaces);
router.post('/:userId/saved-places', addSavedPlace);
router.delete('/:userId/saved-places/:placeId', removeSavedPlace);

// Payment Methods
router.get('/:userId/payment-methods', getPaymentMethods);
router.post('/:userId/payment-methods', addPaymentMethod);
router.delete('/:userId/payment-methods/:methodId', removePaymentMethod);

// Wallet
router.post('/:userId/wallet/add', addMoneyToWallet);
router.get('/:userId/wallet', getUserWallet);

// Vehicles
router.post('/:userId/vehicles', vehicleUploads, addVehicle);
router.put('/:userId/vehicles/:vehicleId', vehicleUploads, updateVehicle);
router.delete('/:userId/vehicles/:vehicleId', removeVehicle);

// Preferences
router.put('/:userId/preferences', updatePreferences);

export default router;
