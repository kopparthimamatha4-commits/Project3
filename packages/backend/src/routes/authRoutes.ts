import express from 'express';
import * as authController from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';
import { upload } from '../config/cloudinary';
import { authValidation } from '../middleware/validation';
import { uploadToCloudinary, getStructuredPath } from '../utils/cloudinaryUtils';
import User from '../models/User';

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
router.post('/upload', protect, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            res.status(400).json({ success: false, message: 'No file uploaded' });
            return;
        }

        const user = await User.findById((req as any).user.id);
        const folder = user ? getStructuredPath({ name: user.name, role: user.role }, 'profile') : 'uploads/misc';

        const result = await uploadToCloudinary(req.file.buffer, folder, {
            public_id: `misc_${Date.now()}`
        });

        res.json({
            success: true,
            url: result.secure_url,
            meta: result
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;
