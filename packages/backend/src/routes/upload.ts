import express from 'express';
import { upload } from '../config/cloudinary';
import {
    uploadRiderProfileImage,
    uploadDriverProfileImage,
    uploadVehicleImages,
    uploadDocumentFile,
    deleteUploadedFile,
    getUploadSignature
} from '../controllers/uploadController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// All routes require authentication
router.use(protect);

/**
 * @route   POST /api/upload/profile/rider
 * @desc    Upload rider profile image
 * @access  Private (Rider)
 */
router.post('/profile/rider', upload.single('profileImage'), uploadRiderProfileImage);

/**
 * @route   POST /api/upload/profile/driver
 * @desc    Upload driver profile image
 * @access  Private (Driver)
 */
router.post('/profile/driver', upload.single('profileImage'), uploadDriverProfileImage);

/**
 * @route   POST /api/upload/vehicle/:vehicleId
 * @desc    Upload vehicle images
 * @access  Private (Rider)
 */
router.post('/vehicle/:vehicleId', upload.array('vehicleImages', 5), uploadVehicleImages);

/**
 * @route   POST /api/upload/document
 * @desc    Upload document (license, RC, insurance, etc.)
 * @access  Private (Driver/Rider)
 */
router.post('/document', upload.single('document'), uploadDocumentFile);

/**
 * @route   DELETE /api/upload/file
 * @desc    Delete uploaded file from Cloudinary
 * @access  Private
 */
router.delete('/file', deleteUploadedFile);

/**
 * @route   GET /api/upload/signature
 * @desc    Get upload signature for client-side uploads
 * @access  Private
 */
router.get('/signature', getUploadSignature);

export default router;
