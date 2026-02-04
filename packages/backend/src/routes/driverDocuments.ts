import { Router } from 'express';
import { Request, Response } from 'express';
import User from '../models/User';
import DriverProfile from '../models/DriverProfile';
import Document from '../models/Document';
import { protect } from '../middleware/authMiddleware';
import { upload } from '../config/cloudinary';

const router = Router();

// Get all driver documents
router.get('/:userId', protect, async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const documents = await Document.find({ ownerType: 'driver', ownerId: userId });
        res.json({ success: true, data: documents });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch documents' });
    }
});

// Upload driver document
router.post('/:userId/upload', protect, upload.single('document'), async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const { type, expiryDate } = req.body;

        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const document = await Document.create({
            ownerType: 'driver',
            ownerId: userId,
            type,
            url: (req.file as any).path || `/uploads/${req.file.filename}`,
            status: 'pending',
            expiryDate: expiryDate ? new Date(expiryDate) : undefined
        });

        // Add document ID to DriverProfile
        await DriverProfile.findOneAndUpdate(
            { userId },
            { $push: { documents: document._id } }
        );

        res.json({ success: true, data: document });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload document' });
    }
});

// Delete driver document
router.delete('/:userId/:documentId', protect, async (req: Request, res: Response) => {
    try {
        const { userId, documentId } = req.params;

        await Document.findByIdAndDelete(documentId);

        // Remove from DriverProfile
        await DriverProfile.findOneAndUpdate(
            { userId },
            { $pull: { documents: documentId } }
        );

        res.json({ success: true, message: 'Document deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete document' });
    }
});

export default router;
