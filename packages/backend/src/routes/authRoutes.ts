import express from 'express';
import * as authController from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';
import { upload } from '../config/cloudinary';
import { authValidation } from '../middleware/validation';

const router = express.Router();

// Public Routes
router.post('/request-otp', authValidation.requestOTP, authController.requestOTP);
router.post('/verify-otp', authValidation.verifyOTP, authController.verifyOTP);
router.post('/login', authValidation.login, authController.login);
router.post('/register', authController.register);

// Protected Routes
router.post('/complete-signup', protect, authValidation.completeSignup, authController.completeSignup);
router.put('/update-profile', protect, authController.updateProfile);
router.get('/me', protect, authController.getCurrentUser);

// Upload Route (Generic)
router.post('/upload', protect, upload.single('file'), (req, res) => {
    if (!req.file) {
        res.status(400).json({ success: false, message: 'No file uploaded' });
        return;
    }
    res.json({
        success: true,
        url: req.file.path, // Cloudinary URL
        meta: req.file
    });
});

export default router;
