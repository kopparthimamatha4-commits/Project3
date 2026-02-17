import { cloudinary, CLOUDINARY_FOLDERS, UPLOAD_PRESETS } from '../config/cloudinary';
import { UploadApiResponse } from 'cloudinary';
import streamifier from 'streamifier';

/**
 * Helper to normalize names for URL-safe paths
 */
const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '_');

/**
 * Generate organized folder path based on user/profile data
 */
export const getStructuredPath = (
    user: { name: string; role: string },
    type: 'kyc' | 'vehicles' | 'license' | 'police_clearance' | 'bank' | 'profile',
    subType?: string // e.g., vehicle model name
) => {
    const roleBase = user.role === 'driver' ? 'drivers' : 'riders';
    const userName = normalize(user.name);

    let path = `uploads/${roleBase}/${userName}`;

    if (type === 'vehicles' && subType) {
        path += `/vehicles/${normalize(subType)}`;
    } else if (type === 'profile') {
        path += `/profile`;
    } else {
        path += `/${type}`;
    }

    return path;
};

/**
 * Upload a file to Cloudinary from buffer
 */
export const uploadToCloudinary = async (
    fileBuffer: Buffer,
    folder: string,
    options: any = {}
): Promise<UploadApiResponse> => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: 'auto',
                ...options
            },
            (error, result) => {
                if (error) {
                    console.error('Cloudinary upload error:', error);
                    return reject(new Error('Failed to upload file to Cloudinary'));
                }
                resolve(result!);
            }
        );
        streamifier.createReadStream(fileBuffer).pipe(uploadStream);
    });
};

/**
 * Upload profile image with structured path
 */
export const uploadProfileImage = async (
    fileBuffer: Buffer,
    user: { name: string; role: string }
): Promise<string> => {
    const folder = getStructuredPath(user, 'profile');

    const result = await uploadToCloudinary(fileBuffer, folder, {
        transformation: UPLOAD_PRESETS.PROFILE_IMAGE.transformation,
        public_id: `profile_${Date.now()}`
    });

    return result.secure_url;
};

/**
 * Upload vehicle image with structured path
 */
export const uploadVehicleImage = async (
    fileBuffer: Buffer,
    user: { name: string; role: string },
    vehicleModel: string
): Promise<string> => {
    const folder = getStructuredPath(user, 'vehicles', vehicleModel);

    const result = await uploadToCloudinary(fileBuffer, folder, {
        transformation: UPLOAD_PRESETS.VEHICLE_IMAGE.transformation,
        public_id: `img_${Date.now()}`
    });

    return result.secure_url;
};

/**
 * Upload document with structured path
 */
export const uploadDocument = async (
    fileBuffer: Buffer,
    user: { name: string; role: string },
    documentType: 'DL' | 'RC' | 'INSURANCE' | 'PCC' | 'AADHAR' | 'OTHER',
    vehicleModel?: string // For RC/Insurance
): Promise<string> => {
    let type: any = 'kyc';
    if (documentType === 'DL') type = 'license';
    if (documentType === 'PCC') type = 'police_clearance';
    if (documentType === 'OTHER') type = 'bank'; // Assuming bank in other or specific

    // For Riders vehicles
    if (user.role === 'rider' && (documentType === 'RC' || documentType === 'INSURANCE') && vehicleModel) {
        type = 'vehicles';
    }

    const folder = getStructuredPath(user, type, vehicleModel);

    const result = await uploadToCloudinary(fileBuffer, folder, {
        transformation: UPLOAD_PRESETS.DOCUMENT.transformation,
        public_id: `${documentType.toLowerCase()}_${Date.now()}`
    });

    return result.secure_url;
};

/**
 * Delete a file from Cloudinary
 */
export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
    try {
        await cloudinary.uploader.destroy(publicId);
    } catch (error) {
        console.error('Cloudinary delete error:', error);
        throw new Error('Failed to delete file from Cloudinary');
    }
};

/**
 * Extract public ID from Cloudinary URL
 */
export const extractPublicId = (url: string): string => {
    // Cloudinary URLs: https://res.cloudinary.com/cloud_name/image/upload/v12345678/folder/subfolder/public_id.jpg
    const parts = url.split('/');
    const uploadIndex = parts.indexOf('upload');
    if (uploadIndex === -1) return '';

    // Everything after vXXXXXXXXX and before extension
    const pathParts = parts.slice(uploadIndex + 2);
    const lastPart = pathParts[pathParts.length - 1];
    const filename = lastPart.split('.')[0];

    const folderPath = pathParts.slice(0, -1).join('/');
    return folderPath ? `${folderPath}/${filename}` : filename;
};

