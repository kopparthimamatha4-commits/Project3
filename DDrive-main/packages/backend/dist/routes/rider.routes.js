"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const rider_controller_1 = require("../controllers/rider.controller");
const router = express_1.default.Router();
// ==================== DASHBOARD ROUTES ====================
router.get('/dashboard/:userId', rider_controller_1.getDashboardData);
// ==================== NOTIFICATION ROUTES ====================
router.get('/notifications/:userId', rider_controller_1.getNotifications);
router.put('/notifications/:id/read', rider_controller_1.markNotificationAsRead);
router.delete('/notifications/:id', rider_controller_1.deleteNotification);
// ==================== RIDE ROUTES ====================
router.get('/rides/:userId', rider_controller_1.getRides);
router.get('/rides/detail/:id', rider_controller_1.getRideById);
router.post('/rides/:id/rate', rider_controller_1.rateRide);
router.post('/rides/:id/cancel', rider_controller_1.cancelRide);
// ==================== PROFILE ROUTES ====================
router.get('/profile/:userId', rider_controller_1.getProfile);
router.put('/profile/:userId', rider_controller_1.updateProfile);
router.post('/profile/:userId/places', rider_controller_1.addSavedPlace);
router.put('/profile/:userId/places/:placeId', rider_controller_1.updateSavedPlace);
router.delete('/profile/:userId/places/:placeId', rider_controller_1.deleteSavedPlace);
// ==================== WALLET ROUTES ====================
router.get('/wallet/:userId', rider_controller_1.getWallet);
router.post('/wallet/:userId/add-money', rider_controller_1.addMoneyToWallet);
// ==================== SUPPORT ROUTES ====================
router.post('/support/:userId/tickets', rider_controller_1.submitSupportTicket);
router.get('/support/:userId/tickets', rider_controller_1.getSupportTickets);
// ==================== SETTINGS ROUTES ====================
router.get('/settings/:userId', rider_controller_1.getSettings);
router.put('/settings/:userId', rider_controller_1.updateSettings);
exports.default = router;
