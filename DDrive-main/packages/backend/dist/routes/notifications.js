"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const router = (0, express_1.Router)();
// Get all notifications for a driver
router.get('/notifications/:driverId', (req, res) => {
    try {
        const { driverId } = req.params;
        const dataPath = path_1.default.join(__dirname, '../data/notifications.json');
        let data = { notifications: [] };
        if (fs_1.default.existsSync(dataPath)) {
            data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        }
        else {
            // Create initial dummy data
            data = {
                notifications: [
                    {
                        id: '1',
                        driverId: 'DRV-001',
                        type: 'earnings',
                        title: 'Payout Processed',
                        message: 'Your payout of ₹5,000 has been successfully processed to your bank account.',
                        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                        read: false
                    },
                    {
                        id: '2',
                        driverId: 'DRV-001',
                        type: 'trip',
                        title: 'Trip Completed',
                        message: 'You completed a trip to Jubilee Hills. Earnings: ₹285',
                        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
                        read: false
                    },
                    {
                        id: '3',
                        driverId: 'DRV-001',
                        type: 'success',
                        title: 'Rating Received',
                        message: 'You received a 5-star rating from your last passenger!',
                        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                        read: true,
                        actionUrl: '/driver/profile'
                    }
                ]
            };
            fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        }
        const driverNotifications = data.notifications.filter((n) => n.driverId === driverId);
        res.json({
            success: true,
            data: driverNotifications
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications'
        });
    }
});
// Get notification detail
router.get('/notifications/:id/detail', (req, res) => {
    try {
        const { id } = req.params;
        const dataPath = path_1.default.join(__dirname, '../data/notifications.json');
        if (!fs_1.default.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        const notification = data.notifications.find((n) => n.id === id);
        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }
        // Add full content based on type (this would come from database in production)
        const detailedNotification = {
            ...notification,
            fullContent: notification.fullContent || `Full details for ${notification.title}`,
            metadata: notification.metadata || {}
        };
        res.json({
            success: true,
            data: detailedNotification
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notification detail'
        });
    }
});
// Mark notification as read
router.put('/notifications/:id/read', (req, res) => {
    try {
        const { id } = req.params;
        const dataPath = path_1.default.join(__dirname, '../data/notifications.json');
        if (!fs_1.default.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        const notificationIndex = data.notifications.findIndex((n) => n.id === id);
        if (notificationIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }
        data.notifications[notificationIndex].read = true;
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            data: data.notifications[notificationIndex],
            message: 'Notification marked as read'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read'
        });
    }
});
// Mark all notifications as read for a driver
router.put('/notifications/:driverId/read-all', (req, res) => {
    try {
        const { driverId } = req.params;
        const dataPath = path_1.default.join(__dirname, '../data/notifications.json');
        if (!fs_1.default.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        data.notifications = data.notifications.map((n) => n.driverId === driverId ? { ...n, read: true } : n);
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            message: 'All notifications marked as read'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to mark all notifications as read'
        });
    }
});
// Delete a notification
router.delete('/notifications/:id', (req, res) => {
    try {
        const { id } = req.params;
        const dataPath = path_1.default.join(__dirname, '../data/notifications.json');
        if (!fs_1.default.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        data.notifications = data.notifications.filter((n) => n.id !== id);
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            message: 'Notification deleted successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete notification'
        });
    }
});
// Clear all notifications for a driver
router.delete('/notifications/:driverId/clear', (req, res) => {
    try {
        const { driverId } = req.params;
        const dataPath = path_1.default.join(__dirname, '../data/notifications.json');
        if (!fs_1.default.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        data.notifications = data.notifications.filter((n) => n.driverId !== driverId);
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            message: 'All notifications cleared successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to clear notifications'
        });
    }
});
exports.default = router;
