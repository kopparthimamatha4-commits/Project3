import { Router, Request, Response } from 'express';
import { Document as DbDocument } from '../models';
import { protect } from '../middleware/authMiddleware';
import mongoose from 'mongoose';

const router = Router();

// Get all driver documents from Database
router.get('/:userId', protect, async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const targetId = userId === 'me' ? (req as any).user.id : userId;

        const documents = await DbDocument.find({
            ownerId: new mongoose.Types.ObjectId(targetId),
            ownerType: 'driver'
        });

        // Map database documents to the expected frontend format
        const docMap: any = {};
        documents.forEach(doc => {
            const key = doc.type.toLowerCase() === 'dl' ? 'drivingLicense' :
                doc.type.toLowerCase() === 'rc' ? 'vehicleRegistration' :
                    doc.type.toLowerCase() === 'insurance' ? 'insurance' :
                        doc.type.toLowerCase() === 'pcc' ? 'backgroundCheck' : doc.type.toLowerCase();

            docMap[key] = {
                number: (doc.metadata as any)?.get('number') || '',
                expiryDate: doc.expiryDate,
                status: doc.status,
                url: doc.url
            };
        });

        res.json({ success: true, data: docMap });
    } catch (error) {
        console.error('Error fetching documents:', error);
        res.status(500).json({ error: 'Failed to fetch documents' });
    }
});

export default router;
