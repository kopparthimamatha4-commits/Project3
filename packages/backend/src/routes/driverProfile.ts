import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';

import { protect } from '../middleware/authMiddleware';

const router = Router();

// Helper to get driver data
const getDriverData = (req: any) => {
    const dataPath = path.join(process.cwd(), 'data/driverProfile.json');
    if (!fs.existsSync(dataPath)) return null;
    const allData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

    // Search by ID first
    const driverId = req.user.id;
    console.log(`[DriverProfile] Looking up driver. ID: ${driverId}, Email: ${req.user.email}, Name: ${req.user.name}`);

    if (allData.profiles[driverId]) {
        console.log(`[DriverProfile] Found by ID: ${driverId}`);
        return allData.profiles[driverId];
    }

    // Search by Email or Name as fallback (for seeded users)
    const profiles = Object.values(allData.profiles);
    const found = profiles.find((p: any) => {
        const pEmail = (p.email || '').toLowerCase().trim();
        const uEmail = (req.user.email || '').toLowerCase().trim();
        const pName = (p.name || '').toLowerCase().trim();
        const uName = (req.user.name || '').toLowerCase().trim();

        return p.id === driverId ||
            (uEmail && pEmail === uEmail) ||
            (uName && pName === uName) ||
            (uName && pName.includes(uName)) ||
            (uName && uName.includes(pName));
    });

    if (found) {
        console.log(`[DriverProfile] Found by name/email: ${found.name}`);
        console.log(`[DriverProfile] Bank Details: ${found.bankDetails ? JSON.stringify(found.bankDetails) : 'MISSING'}`);
        return found;
    }

    console.log(`[DriverProfile] No match found. Falling back to Rajesh.`);
    // Fallback to a default if not found (for Rajesh demo)
    return allData.profiles["ac4d8488-3f67-4929-b5a0-0f6f4628ad83"];
};

// Help save driver data
const saveDriverData = (req: any, driverData: any) => {
    const dataPath = path.join(process.cwd(), 'data/driverProfile.json');
    const allData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    allData.profiles[req.user.id || "ac4d8488-3f67-4929-b5a0-0f6f4628ad83"] = driverData;
    fs.writeFileSync(dataPath, JSON.stringify(allData, null, 2));
};

// Get driver profile data
router.get('/profile', protect, (req: any, res: Response) => {
    try {
        const driver = getDriverData(req);
        if (!driver) {
            console.log(`[DriverProfile] Profile not found for ${req.user.name}`);
            return res.status(404).json({ success: false, message: 'Driver not found' });
        }
        console.log(`[DriverProfile] Sending profile for ${driver.name}. Bank: ${driver.bankDetails ? 'YES' : 'NO'}`);
        if (driver.bankDetails) {
            console.log(`[DriverProfile] Bank Details: ${JSON.stringify(driver.bankDetails)}`);
        }
        res.json({ success: true, data: driver });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch driver profile' });
    }
});

// Update profile information
router.put('/profile', protect, (req: any, res: Response) => {
    try {
        const updates = req.body;
        const driver = getDriverData(req);
        if (!driver) return res.status(404).json({ message: 'Not found' });

        if (updates.name) driver.name = updates.name;
        if (updates.email) driver.email = updates.email;
        if (updates.phone) driver.phone = updates.phone;
        if (updates.alternatePhone) driver.alternatePhone = updates.alternatePhone;
        if (updates.profileImage) driver.profileImage = updates.profileImage;

        saveDriverData(req, driver);
        res.json({ success: true, data: driver, message: 'Profile updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Update contact information
router.put('/contact', protect, (req: any, res: Response) => {
    try {
        const updates = req.body;
        const driver = getDriverData(req);
        if (!driver) return res.status(404).json({ message: 'Not found' });

        if (updates.email) driver.email = updates.email;
        if (updates.phone) driver.phone = updates.phone;
        if (updates.alternatePhone) driver.alternatePhone = updates.alternatePhone;
        if (updates.address) driver.address = { ...driver.address, ...updates.address };
        if (updates.emergencyContact) driver.emergencyContact = { ...driver.emergencyContact, ...updates.emergencyContact };

        saveDriverData(req, driver);
        res.json({ success: true, data: driver, message: 'Contact updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Update membership type
router.post('/membership', protect, (req: any, res: Response) => {
    try {
        const { membershipType } = req.body;
        const driver = getDriverData(req);
        if (!driver) return res.status(404).json({ message: 'Not found' });

        driver.membershipType = membershipType;
        // Logic for benefits... (omitted for brevity but should be here)
        saveDriverData(req, driver);
        res.json({ success: true, data: driver, message: 'Membership updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Upload profile image
router.post('/profile/upload', protect, (req: any, res: Response) => {
    try {
        const { imageData } = req.body;
        const driver = getDriverData(req);
        if (!driver) return res.status(404).json({ message: 'Not found' });

        driver.profileImage = imageData;
        saveDriverData(req, driver);
        res.json({ success: true, data: driver, message: 'Image uploaded' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// View bank details
router.post('/bank/verify', protect, (req: any, res: Response) => {
    try {
        const { otp } = req.body;
        if (otp === '123456') {
            const driver = getDriverData(req);
            res.json({ success: true, data: driver?.bankDetails, message: 'Verified' });
        } else {
            res.status(400).json({ success: false, message: 'Invalid OTP' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Add/Update bank details
router.put('/bank', protect, (req: any, res: Response) => {
    try {
        const bankDetails = req.body;
        const driver = getDriverData(req);
        if (!driver) return res.status(404).json({ message: 'Not found' });

        driver.bankDetails = { ...driver.bankDetails, ...bankDetails };
        saveDriverData(req, driver);
        res.json({ success: true, data: driver, message: 'Bank updated' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Get earnings details
router.get('/earnings', protect, (req: any, res: Response) => {
    try {
        const driver = getDriverData(req);
        res.json({
            success: true,
            data: {
                earnings: driver?.earnings,
                payouts: [
                    { id: 1, date: "2024-12-01", amount: 5000, status: "Completed", reference: "TXN12345" },
                    { id: 2, date: "2024-11-24", amount: 4500, status: "Completed", reference: "TXN12340" },
                ]
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Request payout
router.post('/earnings/payout', protect, (req: any, res: Response) => {
    try {
        const { amount } = req.body;
        const driver = getDriverData(req);
        const newPayout = { id: Date.now(), date: new Date().toISOString().split('T')[0], amount: amount || driver?.earnings?.today, status: "Processing", reference: `TXN${Math.floor(Math.random() * 100000)}` };
        res.json({ success: true, data: newPayout, message: 'Payout requested' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

// Get top places
router.get('/dashboard/top-places', protect, (req: any, res: Response) => {
    try {
        const topPlaces = [
            { name: 'Hitech City', trips: 45, earnings: 3200, demand: 'High' },
            { name: 'Gachibowli', trips: 38, earnings: 2850, demand: 'High' },
            { name: 'Jubilee Hills', trips: 32, earnings: 2400, demand: 'Medium' },
        ];
        res.json({ success: true, data: topPlaces });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed' });
    }
});

export default router;
