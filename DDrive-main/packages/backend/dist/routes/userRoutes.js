"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const router = (0, express_1.Router)();
// Profile
router.get('/:userId/profile', userController_1.getUserProfile);
router.put('/:userId/profile', userController_1.updateUserProfile);
// Saved Places
router.post('/:userId/saved-places', userController_1.addSavedPlace);
router.delete('/:userId/saved-places/:placeId', userController_1.removeSavedPlace);
// Payment Methods
router.post('/:userId/payment-methods', userController_1.addPaymentMethod);
router.delete('/:userId/payment-methods/:methodId', userController_1.removePaymentMethod);
// Wallet
router.post('/:userId/wallet/add', userController_1.addMoneyToWallet);
exports.default = router;
