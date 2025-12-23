import express from 'express';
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

const router = express.Router();

// ==================== DASHBOARD ROUTES ====================
router.get('/dashboard/:userId', getDashboardData);

// ==================== NOTIFICATION ROUTES ====================
router.get('/notifications/:userId', getNotifications);
router.put('/notifications/:id/read', markNotificationAsRead);
router.delete('/notifications/:id', deleteNotification);

// ==================== RIDE ROUTES ====================
router.get('/rides/:userId', getRides);
router.get('/rides/detail/:id', getRideById);
router.post('/rides/:id/rate', rateRide);
router.post('/rides/:id/cancel', cancelRide);

// ==================== PROFILE ROUTES ====================
router.get('/profile/:userId', getProfile);
router.put('/profile/:userId', updateProfile);
router.post('/profile/:userId/places', addSavedPlace);
router.put('/profile/:userId/places/:placeId', updateSavedPlace);
router.delete('/profile/:userId/places/:placeId', deleteSavedPlace);

// ==================== WALLET ROUTES ====================
router.get('/wallet/:userId', getWallet);
router.post('/wallet/:userId/add-money', addMoneyToWallet);

// ==================== SUPPORT ROUTES ====================
router.post('/support/:userId/tickets', submitSupportTicket);
router.get('/support/:userId/tickets', getSupportTickets);

// ==================== SETTINGS ROUTES ====================
router.get('/settings/:userId', getSettings);
router.put('/settings/:userId', updateSettings);

export default router;
