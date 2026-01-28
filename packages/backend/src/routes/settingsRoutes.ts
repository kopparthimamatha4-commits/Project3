import express from 'express';
import {
    getUserSettings,
    updateProfile,
    updatePreferences,
    updateNotifications,
    updatePrivacy,
    updateSecurity,
    addSavedAddress,
    updateSavedAddress,
    deleteSavedAddress,
    addEmergencyContact,
    deleteEmergencyContact,
    updateAppSettings,
    changePassword,
    deleteAccount
} from '../controllers/settingsController';

const router = express.Router();

// Get settings
router.get('/user/:userId', getUserSettings);

// Profile
router.put('/profile', updateProfile);

// Preferences
router.put('/preferences', updatePreferences);
router.put('/notifications', updateNotifications);
router.put('/privacy', updatePrivacy);

// Security
router.put('/security', updateSecurity);
router.post('/change-password', changePassword);

// Saved Addresses
router.post('/addresses', addSavedAddress);
router.put('/addresses/:addressId', updateSavedAddress);
router.delete('/addresses/:addressId', deleteSavedAddress);

// Emergency Contacts
router.post('/emergency-contacts', addEmergencyContact);
router.delete('/emergency-contacts/:contactId', deleteEmergencyContact);

// App Settings
router.put('/app-settings', updateAppSettings);

// Account
router.delete('/account', deleteAccount);

export default router;
