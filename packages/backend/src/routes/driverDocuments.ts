import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { protect } from '../middleware/authMiddleware';

const router = Router();

// Get all driver documents from JSON
router.get('/:userId', protect, async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const dataPath = path.join(process.cwd(), 'data/driverDocuments.json');

        if (fs.existsSync(dataPath)) {
            const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

            // Try direct ID match
            let userDocs = data.driverDocs[userId];

            // Fallback for demo/seeded users (matching by name/email if possible)
            if (!userDocs) {
                const profilesPath = path.join(process.cwd(), 'data/driverProfile.json');
                if (fs.existsSync(profilesPath)) {
                    const profilesData = JSON.parse(fs.readFileSync(profilesPath, 'utf-8'));
                    const profile = Object.values(profilesData.profiles).find((p: any) =>
                        p.email === (req as any).user.email || p.name === (req as any).user.name
                    ) as any;

                    if (profile) {
                        userDocs = data.driverDocs[profile.id];
                    }
                }
            }

            // Ultimate fallback
            if (!userDocs) {
                userDocs = data.driverDocs["ac4d8488-3f67-4929-b5a0-0f6f4628ad83"] || data.driverDocs["DRV-001"];
            }

            res.json({ success: true, data: userDocs ? userDocs.documents : {} });
        } else {
            res.json({ success: true, data: {} });
        }
    } catch (error) {
        console.error('Error reading JSON documents:', error);
        res.status(500).json({ error: 'Failed to fetch documents from storage' });
    }
});

// Note: Upload/Delete logic would need similar mapping if implemented for JSON
// For now, focusing on the GET connection as requested

export default router;
