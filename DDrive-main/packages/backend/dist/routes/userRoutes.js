"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const userController_1 = require("../controllers/userController");
const router = (0, express_1.Router)();
// Configure Multer
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path_1.default.join(process.cwd(), 'uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path_1.default.extname(file.originalname));
    }
});
const upload = (0, multer_1.default)({ storage: storage });
const vehicleUploads = upload.fields([
    { name: 'rc', maxCount: 1 },
    { name: 'image', maxCount: 1 }
]);
const profileUpload = upload.single('profileImage');
// Apply auth middleware to all user routes
router.use(authMiddleware_1.authenticateToken);
// Profile
router.get('/:userId/profile', userController_1.getUserProfile);
router.put('/:userId/profile', profileUpload, userController_1.updateUserProfile);
// Notifications
router.get('/:userId/notifications', userController_1.getUserNotifications);
// Saved Places
router.get('/:userId/saved-places', userController_1.getSavedPlaces);
router.post('/:userId/saved-places', userController_1.addSavedPlace);
router.delete('/:userId/saved-places/:placeId', userController_1.removeSavedPlace);
// Payment Methods
router.get('/:userId/payment-methods', userController_1.getPaymentMethods);
router.post('/:userId/payment-methods', userController_1.addPaymentMethod);
router.delete('/:userId/payment-methods/:methodId', userController_1.removePaymentMethod);
// Wallet
router.post('/:userId/wallet/add', userController_1.addMoneyToWallet);
router.get('/:userId/wallet', userController_1.getUserWallet);
// Vehicles
router.post('/:userId/vehicles', vehicleUploads, userController_1.addVehicle);
router.put('/:userId/vehicles/:vehicleId', vehicleUploads, userController_1.updateVehicle);
router.delete('/:userId/vehicles/:vehicleId', userController_1.removeVehicle);
// Preferences
router.put('/:userId/preferences', userController_1.updatePreferences);
exports.default = router;
