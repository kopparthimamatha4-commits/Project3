import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware';
import { upload } from '../config/cloudinary';
import {
    // Dashboard
    getDashboardData,

    // Notifications
    getNotifications,
    markNotificationAsRead,
    deleteNotification,

    // Rides
    getRides,
    getRideById,
    rateRide,
    cancelRide,

    // Profile
    getProfile,
    updateProfile,
    addSavedPlace,
    updateSavedPlace,
    deleteSavedPlace,

    // Wallet
    getWallet,
    addMoneyToWallet,

    // Support
    submitSupportTicket,
    getSupportTickets,

    // Settings
    updateSettings,
    getSettings
} from '../controllers/rider.controller';

import {
    getUserVehicles,
    addVehicle,
    updateVehicle,
    removeVehicle
} from '../controllers/vehicleController';

const router = express.Router();

// Apply authentication and role authorization to all routes
router.use(protect);
router.use(authorize('rider'));

const vehicleUploads = upload.fields([
    { name: 'rcFront', maxCount: 1 },
    { name: 'rcBack', maxCount: 1 },
    { name: 'image', maxCount: 1 }
]);

// ==================== DASHBOARD ROUTES ====================
router.get('/dashboard', getDashboardData);

// ==================== NOTIFICATION ROUTES ====================
router.get('/notifications', getNotifications);
router.put('/notifications/:id/read', markNotificationAsRead);
router.delete('/notifications/:id', deleteNotification);

// ==================== RIDE ROUTES ====================
router.get('/rides', getRides);
router.get('/rides/:id', getRideById);
router.post('/rides/:id/rate', rateRide);
router.post('/rides/:id/cancel', cancelRide);

// ==================== PROFILE ROUTES ====================
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/profile/places', addSavedPlace);
router.put('/profile/places/:placeId', updateSavedPlace);
router.delete('/profile/places/:placeId', deleteSavedPlace);

// ==================== VEHICLE ROUTES ====================
router.get('/vehicles', getUserVehicles);
router.post('/vehicles', vehicleUploads, addVehicle);
router.put('/vehicles/:vehicleId', vehicleUploads, updateVehicle);
router.delete('/vehicles/:vehicleId', removeVehicle);

// ==================== WALLET ROUTES ====================
router.get('/wallet', getWallet);
router.post('/wallet/add-money', addMoneyToWallet);

// ==================== SUPPORT ROUTES ====================
router.post('/support/tickets', submitSupportTicket);
router.get('/support/tickets', getSupportTickets);

// ==================== SETTINGS ROUTES ====================
router.get('/settings', getSettings);
router.put('/settings', updateSettings);

export default router;
