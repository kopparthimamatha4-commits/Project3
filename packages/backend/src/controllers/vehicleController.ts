
import { Request, Response } from 'express';
import Vehicle from '../models/Vehicle';
import RiderProfile from '../models/RiderProfile';
import Document from '../models/Document';

// Helper
const getUserId = (req: Request) => (req as any).user?.id;

export const getUserVehicles = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const vehicles = await Vehicle.find({ riderId: userId }).populate('documents');
        res.json({ success: true, data: vehicles });
    } catch (error) {
        console.error('Get Vehicles Error:', error);
        res.status(500).json({ error: 'Failed to fetch vehicles' });
    }
};

export const getVehicleById = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { vehicleId } = req.params;
        const vehicle = await Vehicle.findOne({ _id: vehicleId, riderId: userId }).populate('documents');

        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        res.json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch vehicle' });
    }
};

export const addVehicle = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const vehicleData = req.body;

        // Validation
        if (!vehicleData.plateNumber || !vehicleData.make || !vehicleData.vehicleModel) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Create vehicle
        const vehicle = await Vehicle.create({
            ...vehicleData,
            riderId: userId,
            isVerified: false
        });

        // Handle File Uploads
        const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
        if (files) {
            const docIds: any[] = [];
            // Map known fields to Doc types
            const fileFields = [
                { field: 'rcFront', type: 'RC' },
                { field: 'rcBack', type: 'RC' },
                { field: 'image', type: 'OTHER' }
            ];

            // We need to import Document model -> Doing it inside function or need explicit import?
            // Need to update imports at check. 
            // Assuming Document imported.

            const DocumentModel = Document;

            for (const item of fileFields) {
                if (files[item.field] && files[item.field][0]) {
                    const file = files[item.field][0];
                    const doc = await DocumentModel.create({
                        ownerType: 'vehicle',
                        ownerId: vehicle._id,
                        type: item.type,
                        url: file.path,
                        status: 'pending'
                    });
                    docIds.push(doc._id);
                }
            }

            if (docIds.length > 0) {
                vehicle.documents = docIds;
                await vehicle.save();
            }
        }

        // Add to RiderProfile
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $push: { vehicles: vehicle._id } },
            { upsert: true }
        );

        res.status(201).json({ success: true, data: vehicle });
    } catch (error) {
        console.error('Add Vehicle Error:', error);
        res.status(500).json({ error: 'Failed to add vehicle' });
    }
};

export const updateVehicle = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { vehicleId } = req.params;
        const updates = req.body;

        const vehicle = await Vehicle.findOneAndUpdate(
            { _id: vehicleId, riderId: userId },
            updates,
            { new: true }
        );

        // Handle File Uploads (Update/Append)
        const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
        if (files) {
            const docIds: any[] = vehicle?.documents || [];
            const fileFields = [
                { field: 'rcFront', type: 'RC' },
                { field: 'rcBack', type: 'RC' },
                { field: 'image', type: 'OTHER' }
            ];

            // Note: simple append for MVP. Real app might replace specific doc types.
            for (const item of fileFields) {
                if (files[item.field] && files[item.field][0]) {
                    const file = files[item.field][0];
                    const doc = await Document.create({
                        ownerType: 'vehicle',
                        ownerId: vehicle?._id,
                        type: item.type,
                        url: file.path,
                        status: 'pending'
                    });
                    docIds.push(doc._id);
                }
            }
            if (vehicle) {
                vehicle.documents = docIds;
                await vehicle.save();
            }
        }

        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        res.json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update vehicle' });
    }
};

export const deleteVehicle = async (req: Request, res: Response) => { // Renamed from removeVehicle to match route convention if needed, but route uses removeVehicle? check routes.
    // userController had removeVehicle. vehicleController had deleteVehicle. I'll export both or standardize.
    // Let's standardise on removeVehicle as per route usage in rider.routes.ts, OR update route.
    // rider.routes.ts imports removeVehicle. vehicleRoutes.ts imports deleteVehicle.
    // I will export 'removeVehicle' as alias to 'deleteVehicle'.
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { vehicleId } = req.params;

        const vehicle = await Vehicle.findOneAndDelete({ _id: vehicleId, riderId: userId });

        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        // Remove from RiderProfile
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $pull: { vehicles: vehicleId } }
        );

        res.json({ success: true, message: 'Vehicle deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete vehicle' });
    }
};
export const removeVehicle = deleteVehicle;

export const uploadVehicleDocument = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        // Cloudinary storage middleware puts the URL in req.file.path
        const fileUrl = req.file.path;

        res.json({
            success: true,
            data: {
                url: fileUrl,
                filename: req.file.filename
            }
        });
    } catch (error) {
        console.error("Upload Error", error);
        res.status(500).json({ error: 'Failed to upload document' });
    }
};
