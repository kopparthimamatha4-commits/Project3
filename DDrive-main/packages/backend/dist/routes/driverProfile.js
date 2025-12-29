"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const router = (0, express_1.Router)();
// Get driver profile data
router.get('/profile/:driverId', (req, res) => {
    try {
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        res.json({
            success: true,
            data: data.driver
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch driver profile'
        });
    }
});
// Update profile information
router.put('/profile/:driverId', (req, res) => {
    try {
        const updates = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update profile fields
        if (updates.name)
            data.driver.name = updates.name;
        if (updates.email)
            data.driver.email = updates.email;
        if (updates.phone)
            data.driver.phone = updates.phone;
        if (updates.alternatePhone)
            data.driver.alternatePhone = updates.alternatePhone;
        if (updates.profileImage)
            data.driver.profileImage = updates.profileImage;
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            data: data.driver,
            message: 'Profile updated successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
});
// Update contact information
router.put('/profile/:driverId/contact', (req, res) => {
    try {
        const updates = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update contact fields
        if (updates.email)
            data.driver.email = updates.email;
        if (updates.phone)
            data.driver.phone = updates.phone;
        if (updates.alternatePhone)
            data.driver.alternatePhone = updates.alternatePhone;
        // Update address
        if (updates.address) {
            data.driver.address = { ...data.driver.address, ...updates.address };
        }
        // Update emergency contact
        if (updates.emergencyContact) {
            data.driver.emergencyContact = { ...data.driver.emergencyContact, ...updates.emergencyContact };
        }
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            data: data.driver,
            message: 'Contact information updated successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update contact information'
        });
    }
});
// Update membership type
router.post('/profile/:driverId/membership', (req, res) => {
    try {
        const { membershipType } = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update membership type
        data.driver.membershipType = membershipType;
        // Update benefits based on membership
        if (membershipType === 'standard') {
            data.driver.membership = {
                type: 'Standard',
                commission: 18,
                benefits: ['Standard ride requests', 'Basic support', 'Weekly earnings report'],
                validUntil: null
            };
        }
        else if (membershipType === 'gold') {
            data.driver.membership = {
                type: 'Gold',
                commission: 12,
                benefits: ['Priority ride requests', 'Lower commission (12%)', '24/7 premium support', 'Exclusive bonuses'],
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
            };
        }
        else if (membershipType === 'premium') {
            data.driver.membership = {
                type: 'Premium',
                commission: 10,
                benefits: ['Highest priority requests', 'Lowest commission (10%)', 'Dedicated account manager', 'Premium insurance', 'Airport pickups'],
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
            };
        }
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            data: data.driver,
            message: `Membership upgraded to ${membershipType} successfully`
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update membership'
        });
    }
});
// Upload profile image
router.post('/profile/:driverId/image', (req, res) => {
    try {
        const { imageData } = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update profile image
        data.driver.profileImage = imageData;
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            data: data.driver,
            message: 'Profile image updated successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to upload profile image'
        });
    }
});
// View bank details (with OTP verification simulation)
router.post('/profile/:driverId/bank/verify', (req, res) => {
    try {
        const { otp } = req.body;
        // Simple OTP verification (in production, use proper OTP service)
        if (otp === '123456') {
            const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
            const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
            res.json({
                success: true,
                data: data.driver.bankDetails,
                message: 'OTP verified successfully'
            });
        }
        else {
            res.status(400).json({
                success: false,
                message: 'Invalid OTP'
            });
        }
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to verify OTP'
        });
    }
});
// Add/Update bank details
router.put('/profile/:driverId/bank', (req, res) => {
    try {
        const bankDetails = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update bank details
        data.driver.bankDetails = { ...data.driver.bankDetails, ...bankDetails };
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            data: data.driver,
            message: 'Bank details updated successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update bank details'
        });
    }
});
// Get earnings details
router.get('/earnings/:driverId', (req, res) => {
    try {
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        res.json({
            success: true,
            data: {
                earnings: data.driver.earnings,
                payouts: [
                    { id: 1, date: "2024-12-01", amount: 5000, status: "Completed", reference: "TXN12345" },
                    { id: 2, date: "2024-11-24", amount: 4500, status: "Completed", reference: "TXN12340" },
                    { id: 3, date: "2024-11-17", amount: 4800, status: "Failed", reference: "TXN12335" },
                ]
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch earnings'
        });
    }
});
// Request payout
router.post('/earnings/:driverId/payout', (req, res) => {
    try {
        const { amount } = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverProfile.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Simulate payout request
        const newPayout = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            amount: amount || data.driver.earnings.today,
            status: "Processing",
            reference: `TXN${Math.floor(Math.random() * 100000)}`
        };
        res.json({
            success: true,
            data: newPayout,
            message: 'Payout request submitted successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to request payout'
        });
    }
});
// Get top places
router.get('/dashboard/:driverId/top-places', (req, res) => {
    try {
        const topPlaces = [
            { name: 'Hitech City', trips: 45, earnings: 3200, demand: 'High' },
            { name: 'Gachibowli', trips: 38, earnings: 2850, demand: 'High' },
            { name: 'Jubilee Hills', trips: 32, earnings: 2400, demand: 'Medium' },
            { name: 'Banjara Hills', trips: 28, earnings: 2100, demand: 'Medium' },
            { name: 'Madhapur', trips: 25, earnings: 1950, demand: 'Medium' },
            { name: 'Kondapur', trips: 22, earnings: 1700, demand: 'Low' },
        ];
        res.json({
            success: true,
            data: topPlaces
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch top places'
        });
    }
});
exports.default = router;
