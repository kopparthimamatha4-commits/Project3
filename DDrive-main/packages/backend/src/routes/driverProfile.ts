import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';

const router = Router();

// Get driver profile data
router.get('/profile/:driverId', (req: Request, res: Response) => {
    try {
        const dataPath = path.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        res.json({
            success: true,
            data: data.driver
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch driver profile'
        });
    }
});

// Update membership type
router.post('/profile/:driverId/membership', (req: Request, res: Response) => {
    try {
        const { membershipType } = req.body;
        const dataPath = path.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        // Update membership type
        data.driver.membershipType = membershipType;

        // Update benefits based on membership
        if (membershipType === 'standard') {
            data.driver.membership = {
                ...data.standardDriver,
                type: 'standard'
            };
        } else if (membershipType === 'premium') {
            data.driver.membership = {
                ...data.premiumDriver,
                type: 'premium'
            };
        }

        // Save updated data
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

        res.json({
            success: true,
            data: data.driver
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update membership'
        });
    }
});

export default router;
