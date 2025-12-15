"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAccount = exports.changePassword = exports.updateAppSettings = exports.deleteEmergencyContact = exports.addEmergencyContact = exports.deleteSavedAddress = exports.updateSavedAddress = exports.addSavedAddress = exports.updateSecurity = exports.updatePrivacy = exports.updateNotifications = exports.updatePreferences = exports.updateProfile = exports.getUserSettings = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const settingsStore = new jsonStore_1.JsonStore('user_settings.json');
const getUserSettings = async (req, res) => {
    try {
        const userId = req.params.userId || '1';
        const settings = await settingsStore.read();
        if (settings.userId !== userId) {
            return res.status(404).json({ error: 'Settings not found' });
        }
        res.json(settings);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
};
exports.getUserSettings = getUserSettings;
const updateProfile = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        settings.profile = { ...settings.profile, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, profile: settings.profile });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
};
exports.updateProfile = updateProfile;
const updatePreferences = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        settings.preferences = { ...settings.preferences, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, preferences: settings.preferences });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update preferences' });
    }
};
exports.updatePreferences = updatePreferences;
const updateNotifications = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        settings.preferences.notifications = {
            ...settings.preferences.notifications,
            ...req.body
        };
        await settingsStore.write(settings);
        res.json({ success: true, notifications: settings.preferences.notifications });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update notifications' });
    }
};
exports.updateNotifications = updateNotifications;
const updatePrivacy = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        settings.preferences.privacy = {
            ...settings.preferences.privacy,
            ...req.body
        };
        await settingsStore.write(settings);
        res.json({ success: true, privacy: settings.preferences.privacy });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update privacy' });
    }
};
exports.updatePrivacy = updatePrivacy;
const updateSecurity = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        settings.security = { ...settings.security, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, security: settings.security });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update security' });
    }
};
exports.updateSecurity = updateSecurity;
const addSavedAddress = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        const newAddress = {
            id: `ADDR-${Date.now().toString().slice(-6)}`,
            ...req.body
        };
        settings.savedAddresses.push(newAddress);
        await settingsStore.write(settings);
        res.json({ success: true, address: newAddress });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add address' });
    }
};
exports.addSavedAddress = addSavedAddress;
const updateSavedAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        const settings = await settingsStore.read();
        const addressIndex = settings.savedAddresses.findIndex((a) => a.id === addressId);
        if (addressIndex === -1) {
            return res.status(404).json({ error: 'Address not found' });
        }
        settings.savedAddresses[addressIndex] = {
            ...settings.savedAddresses[addressIndex],
            ...req.body
        };
        await settingsStore.write(settings);
        res.json({ success: true, address: settings.savedAddresses[addressIndex] });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update address' });
    }
};
exports.updateSavedAddress = updateSavedAddress;
const deleteSavedAddress = async (req, res) => {
    try {
        const { addressId } = req.params;
        const settings = await settingsStore.read();
        settings.savedAddresses = settings.savedAddresses.filter((a) => a.id !== addressId);
        await settingsStore.write(settings);
        res.json({ success: true, message: 'Address deleted' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete address' });
    }
};
exports.deleteSavedAddress = deleteSavedAddress;
const addEmergencyContact = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        const newContact = {
            id: `EC-${Date.now().toString().slice(-6)}`,
            ...req.body
        };
        settings.emergencyContacts.push(newContact);
        await settingsStore.write(settings);
        res.json({ success: true, contact: newContact });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add emergency contact' });
    }
};
exports.addEmergencyContact = addEmergencyContact;
const deleteEmergencyContact = async (req, res) => {
    try {
        const { contactId } = req.params;
        const settings = await settingsStore.read();
        settings.emergencyContacts = settings.emergencyContacts.filter((c) => c.id !== contactId);
        await settingsStore.write(settings);
        res.json({ success: true, message: 'Emergency contact deleted' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete emergency contact' });
    }
};
exports.deleteEmergencyContact = deleteEmergencyContact;
const updateAppSettings = async (req, res) => {
    try {
        const settings = await settingsStore.read();
        settings.appSettings = { ...settings.appSettings, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, appSettings: settings.appSettings });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update app settings' });
    }
};
exports.updateAppSettings = updateAppSettings;
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        // In a real app, verify current password
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Both passwords required' });
        }
        const settings = await settingsStore.read();
        settings.security.lastPasswordChange = new Date().toISOString();
        await settingsStore.write(settings);
        res.json({ success: true, message: 'Password changed successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to change password' });
    }
};
exports.changePassword = changePassword;
const deleteAccount = async (req, res) => {
    try {
        // In a real app, this would delete the user account
        res.json({ success: true, message: 'Account deletion initiated' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete account' });
    }
};
exports.deleteAccount = deleteAccount;
