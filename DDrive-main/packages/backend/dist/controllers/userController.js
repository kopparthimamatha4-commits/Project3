"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addMoneyToWallet = exports.removePaymentMethod = exports.addPaymentMethod = exports.removeSavedPlace = exports.addSavedPlace = exports.updateUserProfile = exports.getUserProfile = void 0;
const userService_1 = require("../services/userService");
const getUserProfile = async (req, res) => {
    try {
        const userId = req.params.userId || '1'; // Mock auth
        const user = await userService_1.userService.findUserById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Don't send password hash
        const { passwordHash, ...userProfile } = user;
        res.json(userProfile);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getUserProfile = getUserProfile;
const updateUserProfile = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const updates = req.body;
        const updatedUser = await userService_1.userService.updateUser(userId, updates);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        const { passwordHash, ...userProfile } = updatedUser;
        res.json(userProfile);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.updateUserProfile = updateUserProfile;
// Saved Places
const addSavedPlace = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const { name, address, type } = req.body;
        const updatedUser = await userService_1.userService.addSavedPlace(userId, { name, address, type });
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.savedPlaces);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.addSavedPlace = addSavedPlace;
const removeSavedPlace = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const placeId = req.params.placeId;
        const updatedUser = await userService_1.userService.removeSavedPlace(userId, placeId);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.savedPlaces);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.removeSavedPlace = removeSavedPlace;
// Payment Methods
const addPaymentMethod = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const { type, name, detail } = req.body;
        const updatedUser = await userService_1.userService.addPaymentMethod(userId, { type, name, detail });
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.paymentMethods);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.addPaymentMethod = addPaymentMethod;
const removePaymentMethod = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const methodId = req.params.methodId;
        const updatedUser = await userService_1.userService.removePaymentMethod(userId, methodId);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.paymentMethods);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.removePaymentMethod = removePaymentMethod;
// Wallet
const addMoneyToWallet = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const { amount } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }
        const updatedUser = await userService_1.userService.updateBalance(userId, amount);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ balance: updatedUser.walletBalance });
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.addMoneyToWallet = addMoneyToWallet;
