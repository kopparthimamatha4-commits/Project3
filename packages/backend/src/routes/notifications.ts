import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';

import { protect } from '../middleware/authMiddleware';

const router = Router();

// Get all notifications for a driver from JSON
router.get('/notifications', protect, (req: any, res: Response) => {
    try {
        const driverId = req.user?.id || 'DRV-001'; // Fallback for demo
        const dataPath = path.join(process.cwd(), 'data/notifications.json');

        let data: any = { notifications: [] };

        if (fs.existsSync(dataPath)) {
            data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
        } else {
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
            fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        }

        const driverNotifications = data.notifications.filter((n: any) =>
            n.driverId === driverId ||
            n.driverId === req.user.email ||
            n.driverId === req.user.name
        );

        res.json({
            success: true,
            data: driverNotifications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications'
        });
    }
});

// Get notification detail
router.get('/notifications/:id/detail', (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const dataPath = path.join(process.cwd(), 'data/notifications.json');

        if (!fs.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
        const notification = data.notifications.find((n: any) => n.id === id);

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
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notification detail'
        });
    }
});

// Mark notification as read
router.put('/notifications/:id/read', (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const dataPath = path.join(process.cwd(), 'data/notifications.json');

        if (!fs.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }

        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        const notificationIndex = data.notifications.findIndex((n: any) => n.id === id);

        if (notificationIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        data.notifications[notificationIndex].read = true;

        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

        res.json({
            success: true,
            data: data.notifications[notificationIndex],
            message: 'Notification marked as read'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read'
        });
    }
});

// Mark all notifications as read for a driver
router.put('/notifications/:driverId/read-all', (req: Request, res: Response) => {
    try {
        const { driverId } = req.params;
        const dataPath = path.join(process.cwd(), 'data/notifications.json');

        if (!fs.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }

        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        data.notifications = data.notifications.map((n: any) =>
            n.driverId === driverId ? { ...n, read: true } : n
        );

        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

        res.json({
            success: true,
            message: 'All notifications marked as read'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to mark all notifications as read'
        });
    }
});

// Delete a notification
router.delete('/notifications/:id', (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const dataPath = path.join(process.cwd(), 'data/notifications.json');

        if (!fs.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }

        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        data.notifications = data.notifications.filter((n: any) => n.id !== id);

        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

        res.json({
            success: true,
            message: 'Notification deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete notification'
        });
    }
});

// Clear all notifications for a driver
router.delete('/notifications/:driverId/clear', (req: Request, res: Response) => {
    try {
        const { driverId } = req.params;
        const dataPath = path.join(process.cwd(), 'data/notifications.json');

        if (!fs.existsSync(dataPath)) {
            return res.status(404).json({
                success: false,
                message: 'Notifications not found'
            });
        }

        const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

        data.notifications = data.notifications.filter((n: any) => n.driverId !== driverId);

        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

        res.json({
            success: true,
            message: 'All notifications cleared successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to clear notifications'
        });
    }
});

export default router;
