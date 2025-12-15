"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserWallet = exports.getUserNotifications = exports.updatePreferences = exports.removeVehicle = exports.updateVehicle = exports.addVehicle = exports.addMoneyToWallet = exports.removePaymentMethod = exports.addPaymentMethod = exports.getPaymentMethods = exports.removeSavedPlace = exports.addSavedPlace = exports.getSavedPlaces = exports.updateUserProfile = exports.getUserProfile = void 0;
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
        if (req.file) {
            updates.profileImage = req.file.filename;
        }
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
const getSavedPlaces = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const user = await userService_1.userService.findUserById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user.savedPlaces || []);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getSavedPlaces = getSavedPlaces;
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
const getPaymentMethods = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const user = await userService_1.userService.findUserById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user.paymentMethods || []);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getPaymentMethods = getPaymentMethods;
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
// Vehicles
const addVehicle = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleData = req.body;
        const files = req.files;
        if (files) {
            if (files['rc'] && files['rc'][0]) {
                vehicleData.documents = { ...vehicleData.documents, rc: files['rc'][0].filename };
            }
            if (files['image'] && files['image'][0]) {
                vehicleData.vehicleImage = files['image'][0].filename;
            }
        }
        const updatedUser = await userService_1.userService.addVehicle(userId, vehicleData);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.vehicles);
    }
    catch (error) {
        console.error('Add/Update Vehicle Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.addVehicle = addVehicle;
const updateVehicle = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleId = req.params.vehicleId;
        const updates = req.body;
        const files = req.files;
        if (files) {
            if (files['rc'] && files['rc'][0]) {
                updates.documents = { ...(updates.documents || {}), rc: files['rc'][0].filename };
            }
            if (files['image'] && files['image'][0]) {
                updates.vehicleImage = files['image'][0].filename;
            }
        }
        const updatedUser = await userService_1.userService.updateVehicle(userId, vehicleId, updates);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User or Vehicle not found' });
        }
        res.json(updatedUser.vehicles);
    }
    catch (error) {
        console.error('Update Vehicle Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.updateVehicle = updateVehicle;
const removeVehicle = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleId = req.params.vehicleId;
        const updatedUser = await userService_1.userService.removeVehicle(userId, vehicleId);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.vehicles);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.removeVehicle = removeVehicle;
const updatePreferences = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const preferences = req.body;
        const updatedUser = await userService_1.userService.updatePreferences(userId, preferences);
        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updatedUser.preferences);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.updatePreferences = updatePreferences;
// Data Endpoints for Dashboard
const getUserNotifications = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const notifications = await userService_1.userService.getUserNotifications(userId);
        res.json(notifications);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getUserNotifications = getUserNotifications;
const getUserWallet = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const wallet = await userService_1.userService.getUserWallet(userId);
        res.json(wallet);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getUserWallet = getUserWallet;
