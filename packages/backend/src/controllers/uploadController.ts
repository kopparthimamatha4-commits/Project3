import { Request, Response } from 'express';
import { upload, cloudinary } from '../config/cloudinary';
import {
    uploadProfileImage,
    uploadVehicleImage,
    uploadDocument,
    deleteFromCloudinary,
    extractPublicId
} from '../utils/cloudinaryUtils';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Vehicle from '../models/Vehicle';
import Document from '../models/Document';

/**
 * Upload rider profile image
 */
export const uploadRiderProfileImage = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        // Fetch user for name
        const user = await User.findById(userId);
        if (!user) return res.status(401).json({ error: 'User not found' });

        // Upload to Cloudinary using buffer
        const imageUrl = await uploadProfileImage(req.file.buffer, { name: user.name, role: 'RIDER' });

        // Update rider profile
        const profile = await RiderProfile.findOneAndUpdate(
            { userId },
            { profileImage: imageUrl },
            { new: true }
        );

        if (!profile) {
            return res.status(404).json({ error: 'Rider profile not found' });
        }

        res.json({
            message: 'Profile image uploaded successfully',
            imageUrl,
            profile
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload profile image' });
    }
};

/**
 * Upload driver profile image
 */
export const uploadDriverProfileImage = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        // Fetch user for name
        const user = await User.findById(userId);
        if (!user) return res.status(401).json({ error: 'User not found' });

        // Upload to Cloudinary using buffer
        const imageUrl = await uploadProfileImage(req.file.buffer, { name: user.name, role: 'DRIVER' });

        // Update driver profile
        const profile = await DriverProfile.findOneAndUpdate(
            { userId },
            { profileImage: imageUrl },
            { new: true }
        );

        if (!profile) {
            return res.status(404).json({ error: 'Driver profile not found' });
        }

        res.json({
            message: 'Profile image uploaded successfully',
            imageUrl,
            profile
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload profile image' });
    }
};

/**
 * Upload vehicle images
 */
export const uploadVehicleImages = async (req: Request, res: Response) => {
    try {
        const { vehicleId } = req.params;
        const userId = (req as any).user.id;

        if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }

        // Verify vehicle ownership
        const vehicle = await Vehicle.findOne({ _id: vehicleId, riderId: userId });
        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found or unauthorized' });
        }

        // Fetch user for name
        const user = await User.findById(userId);
        if (!user) return res.status(401).json({ error: 'User not found' });

        // Upload all images with context
        const uploadPromises = (req.files as any[]).map((file: any) =>
            uploadVehicleImage(file.buffer, { name: user.name, role: 'RIDER' }, vehicle.vehicleModel)
        );
        const imageUrls = await Promise.all(uploadPromises);

        // Create document records for each image
        const documentPromises = imageUrls.map(url =>
            Document.create({
                ownerType: 'VEHICLE',
                ownerId: vehicleId,
                type: 'OTHER',
                url,
                status: 'VERIFIED'
            })
        );
        const documents = await Promise.all(documentPromises);

        // Update vehicle with document references
        vehicle.documents = [...vehicle.documents, ...documents.map(doc => doc._id)];
        await vehicle.save();

        res.json({
            message: 'Vehicle images uploaded successfully',
            imageUrls,
            documents,
            vehicle
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload vehicle images' });
    }
};

/**
 * Upload document (license, RC, insurance, etc.)
 */
export const uploadDocumentFile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { documentType, ownerType, ownerId, expiryDate, metadata } = req.body;

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        // Validate document type
        const validTypes = ['DL', 'RC', 'INSURANCE', 'PCC', 'AADHAR', 'OTHER'];
        if (!validTypes.includes(documentType)) {
            return res.status(400).json({ error: 'Invalid document type' });
        }

        // Fetch user context
        const user = await User.findById(userId);
        if (!user) return res.status(401).json({ error: 'User not found' });

        // If it's a vehicle document, get vehicle context
        let vehicleModel = '';
        if (ownerType === 'VEHICLE' && ownerId) {
            const vehicle = await Vehicle.findById(ownerId);
            if (vehicle) vehicleModel = vehicle.vehicleModel;
        }

        // Upload to Cloudinary with structured path
        const documentUrl = await uploadDocument(req.file.buffer, { name: user.name, role: user.role }, documentType, vehicleModel);

        // Create document record
        const document = await Document.create({
            ownerType: ownerType || 'DRIVER',
            ownerId: ownerId || userId,
            type: documentType,
            url: documentUrl,
            status: 'PENDING',
            expiryDate: expiryDate ? new Date(expiryDate) : undefined,
            metadata: metadata ? JSON.parse(metadata) : {}
        });

        // Update appropriate profile with document reference
        if (ownerType === 'DRIVER' || (!ownerType && user.role === 'DRIVER')) {
            await DriverProfile.findOneAndUpdate(
                { userId: ownerId || userId },
                { $push: { documents: document._id } }
            );
        }

        res.json({
            message: 'Document uploaded successfully',
            documentUrl,
            document
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload document' });
    }
};

/**
 * Delete uploaded file
 */
export const deleteUploadedFile = async (req: Request, res: Response) => {
    try {
        const { fileUrl } = req.body;

        if (!fileUrl) {
            return res.status(400).json({ error: 'File URL is required' });
        }

        // Extract public ID and delete from Cloudinary
        const publicId = extractPublicId(fileUrl);
        await deleteFromCloudinary(publicId);

        res.json({
            message: 'File deleted successfully'
        });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ error: 'Failed to delete file' });
    }
};

/**
 * Get upload signature for client-side uploads
 */
export const getUploadSignature = async (req: Request, res: Response) => {
    try {
        const { folder } = req.query;
        const timestamp = Math.round(new Date().getTime() / 1000);

        // Generate signature for secure client-side uploads
        const signature = cloudinary.utils.api_sign_request(
            {
                timestamp,
                folder: folder as string || 'ddrive_general'
            },
            process.env.CLOUDINARY_API_SECRET!
        );

        res.json({
            signature,
            timestamp,
            cloudName: process.env.CLOUDINARY_CLOUD_NAME,
            apiKey: process.env.CLOUDINARY_API_KEY,
            folder: folder || 'ddrive_general'
        });
    } catch (error) {
        console.error('Signature error:', error);
        res.status(500).json({ error: 'Failed to generate upload signature' });
    }
};
