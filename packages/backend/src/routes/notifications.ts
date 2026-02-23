import { Router, Request, Response } from 'express';
import { Notification } from '../models';
import { protect } from '../middleware/authMiddleware';
import mongoose from 'mongoose';

const router = Router();

// Get all notifications for a user/driver from DB
router.get('/notifications', protect, async (req: any, res: Response) => {
    try {
        const userId = req.user.id;
        const notifications = await Notification.find({ userId: new mongoose.Types.ObjectId(userId) })
            .sort({ createdAt: -1 })
            .limit(50);

        res.json({
            success: true,
            data: notifications.map(n => ({
                id: n._id,
                userId: n.userId,
                type: n.type,
                title: n.title,
                message: n.message,
                timestamp: n.createdAt,
                read: n.isRead,
                actionUrl: (n as any).actionUrl
            }))
        });
    } catch (error) {
        console.error('Fetch notifications error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications'
        });
    }
});

// Get notification detail
router.get('/notifications/:id/detail', protect, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const notification = await Notification.findById(id);

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        res.json({
            success: true,
            data: notification
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notification detail'
        });
    }
});

// Mark notification as read
router.put('/notifications/:id/read', protect, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const notification = await Notification.findByIdAndUpdate(
            id,
            { $set: { isRead: true } },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        res.json({
            success: true,
            data: notification,
            message: 'Notification marked as read'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read'
        });
    }
});

// Mark all notifications as read
router.put('/notifications/read-all', protect, async (req: any, res: Response) => {
    try {
        const userId = req.user.id;
        await Notification.updateMany(
            { userId: new mongoose.Types.ObjectId(userId), isRead: false },
            { $set: { isRead: true } }
        );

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
router.delete('/notifications/:id', protect, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await Notification.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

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

// Clear all notifications
router.delete('/notifications/clear-all', protect, async (req: any, res: Response) => {
    try {
        const userId = req.user.id;
        await Notification.deleteMany({ userId: new mongoose.Types.ObjectId(userId) });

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
