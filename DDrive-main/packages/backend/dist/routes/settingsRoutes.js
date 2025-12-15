"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const settingsController_1 = require("../controllers/settingsController");
const router = express_1.default.Router();
// Get settings
router.get('/user/:userId', settingsController_1.getUserSettings);
// Profile
router.put('/profile', settingsController_1.updateProfile);
// Preferences
router.put('/preferences', settingsController_1.updatePreferences);
router.put('/notifications', settingsController_1.updateNotifications);
router.put('/privacy', settingsController_1.updatePrivacy);
// Security
router.put('/security', settingsController_1.updateSecurity);
router.post('/change-password', settingsController_1.changePassword);
// Saved Addresses
router.post('/addresses', settingsController_1.addSavedAddress);
router.put('/addresses/:addressId', settingsController_1.updateSavedAddress);
router.delete('/addresses/:addressId', settingsController_1.deleteSavedAddress);
// Emergency Contacts
router.post('/emergency-contacts', settingsController_1.addEmergencyContact);
router.delete('/emergency-contacts/:contactId', settingsController_1.deleteEmergencyContact);
// App Settings
router.put('/app-settings', settingsController_1.updateAppSettings);
// Account
router.delete('/account', settingsController_1.deleteAccount);
exports.default = router;
