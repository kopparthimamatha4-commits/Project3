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

// 2. Configure Storage
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        // Dynamic folder logic based on file field name or route
        let folderName = 'ddrive_general';

        if (file.fieldname === 'profileImage') folderName = 'ddrive_profiles';
        if (file.fieldname === 'document') folderName = 'ddrive_documents';
        if (file.fieldname === 'vehicleImage') folderName = 'ddrive_vehicles';

        return {
            folder: folderName,
            allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
            public_id: `${file.fieldname}-${Date.now()}` // unique filename
        };
    },
});

// 3. Export Multer Upload Middleware
export const upload = multer({ storage: storage });
export { cloudinary };
