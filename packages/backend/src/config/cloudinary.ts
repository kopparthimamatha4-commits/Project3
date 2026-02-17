import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import dotenv from 'dotenv';

dotenv.config();

// 1. Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 2. Folder structure for organized uploads
export const CLOUDINARY_FOLDERS = {
    RIDER_PROFILES: 'ddrive/riders/profiles',
    DRIVER_PROFILES: 'ddrive/drivers/profiles',
    VEHICLES: 'ddrive/vehicles',
    DOCUMENTS: {
        LICENSES: 'ddrive/documents/licenses',
        RC: 'ddrive/documents/rc',
        INSURANCE: 'ddrive/documents/insurance',
        PCC: 'ddrive/documents/pcc',
        AADHAR: 'ddrive/documents/aadhar',
        OTHER: 'ddrive/documents/other'
    }
};

// 3. Upload options for different file types
export const UPLOAD_PRESETS = {
    PROFILE_IMAGE: {
        transformation: [
            { width: 500, height: 500, crop: 'fill', gravity: 'face' },
            { quality: 'auto:good' }
        ],
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
    },
    VEHICLE_IMAGE: {
        transformation: [
            { width: 1200, height: 800, crop: 'limit' },
            { quality: 'auto:good' }
        ],
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
    },
    DOCUMENT: {
        transformation: [
            { width: 1500, height: 2000, crop: 'limit' },
            { quality: 'auto:best' }
        ],
        allowed_formats: ['jpg', 'jpeg', 'png', 'pdf']
    }
};

// 4. Configure Memory Storage for flexible uploads
const storage = multer.memoryStorage();

// 5. Export Multer Upload Middleware
export const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    }
});

export { cloudinary };
