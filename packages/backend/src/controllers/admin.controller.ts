import { Request, Response } from 'express';
import {
    User,
    RiderProfile,
    DriverProfile,
    Vehicle,
    Booking,
    Transaction,
    Document as DocumentModel,
    Notification,
    Promo,
    Earning
} from '../models';

/**
 * ============================================
 * DASHBOARD & ANALYTICS
 * ============================================
 */

export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        const [
            totalUsers,
            totalRiders,
            totalDrivers,
            totalBookings,
            completedBookings,
            totalRevenue,
            totalVehicles,
            pendingDocuments
        ] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: 'rider' }),
            User.countDocuments({ role: 'driver' }),
            Booking.countDocuments(),
            Booking.countDocuments({ status: 'completed' }),
            Booking.aggregate([
                { $match: { status: 'completed' } },
                { $group: { _id: null, total: { $sum: '$fare' } } }
            ]),
            Vehicle.countDocuments(),
            DocumentModel.countDocuments({ status: 'pending' })
        ]);

        // Get revenue trends for the last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const revenueTrends = await Booking.aggregate([
            {
                $match: {
                    status: 'completed',
                    startTime: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$startTime" } },
                    revenue: { $sum: "$fare" },
                    bookings: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        // Get recent activity
        const recentBookings = await Booking.find()
            .sort({ startTime: -1 })
            .limit(10)
            .populate('riderId', 'name email')
            .populate('driverId', 'name email');

        res.json({
            stats: {
                totalUsers,
                totalRiders,
                totalDrivers,
                verifiedDrivers: await User.countDocuments({ role: 'driver', isVerified: true }),
                totalBookings,
                completedBookings,
                cancelledBookings: await Booking.countDocuments({ status: 'cancelled' }),
                totalRevenue: totalRevenue[0]?.total || 0,
                totalVehicles,
                pendingDocuments
            },
            revenueTrends,
            recentBookings
        });
    } catch (error) {
        console.error('Dashboard stats error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard stats' });
    }
};

/**
 * ============================================
 * USER MANAGEMENT
 * ============================================
 */

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const { role, status, search, page = 1, limit = 20 } = req.query;

        const filter: any = {};
        if (role) filter.role = role;
        if (status) filter.status = status;
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (Number(page) - 1) * Number(limit);

        const [users, total] = await Promise.all([
            User.find(filter)
                .select('-password')
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: -1 }),
            User.countDocuments(filter)
        ]);

        res.json({
            users,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Get profile based on role
        let profile = null;
        if (user.role === 'rider') {
            profile = await RiderProfile.findOne({ userId: id })
                .populate('savedLocations')
                .populate('vehicles');
        } else if (user.role === 'driver') {
            profile = await DriverProfile.findOne({ userId: id })
                .populate('documents');
        }

        res.json({ user, profile });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Don't allow password updates through this endpoint
        delete updates.password;

        const user = await User.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ message: 'User updated successfully', user });
    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({ error: 'Failed to update user' });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Delete associated data
        if (user.role === 'rider') {
            await RiderProfile.deleteOne({ userId: id });
        } else if (user.role === 'driver') {
            await DriverProfile.deleteOne({ userId: id });
        }

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ error: 'Failed to delete user' });
    }
};

export const blockUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndUpdate(
            id,
            { status: 'blocked' },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ message: 'User blocked successfully', user });
    } catch (error) {
        console.error('Block user error:', error);
        res.status(500).json({ error: 'Failed to block user' });
    }
};

export const unblockUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndUpdate(
            id,
            { status: 'active' },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ message: 'User unblocked successfully', user });
    } catch (error) {
        console.error('Unblock user error:', error);
        res.status(500).json({ error: 'Failed to unblock user' });
    }
};

/**
 * ============================================
 * BOOKING MANAGEMENT
 * ============================================
 */

export const getAllBookings = async (req: Request, res: Response) => {
    try {
        const { status, search, page = 1, limit = 20 } = req.query;

        const filter: any = {};
        if (status) filter.status = status;
        if (search) filter.tripId = { $regex: search, $options: 'i' };

        const skip = (Number(page) - 1) * Number(limit);

        const [bookings, total] = await Promise.all([
            Booking.find(filter)
                .populate('riderId', 'name email phone')
                .populate('driverId', 'name email phone')
                .populate('vehicleId', 'make vehicleModel plateNumber')
                .skip(skip)
                .limit(Number(limit))
                .sort({ startTime: -1 }),
            Booking.countDocuments(filter)
        ]);

        res.json({
            bookings,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get bookings error:', error);
        res.status(500).json({ error: 'Failed to fetch bookings' });
    }
};

export const getBookingById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findById(id)
            .populate('riderId', 'name email phone')
            .populate('driverId', 'name email phone')
            .populate('vehicleId');

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        res.json({ booking });
    } catch (error) {
        console.error('Get booking error:', error);
        res.status(500).json({ error: 'Failed to fetch booking' });
    }
};

export const updateBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const booking = await Booking.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        res.json({ message: 'Booking updated successfully', booking });
    } catch (error) {
        console.error('Update booking error:', error);
        res.status(500).json({ error: 'Failed to update booking' });
    }
};

export const deleteBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const booking = await Booking.findByIdAndDelete(id);
        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        res.json({ message: 'Booking deleted successfully' });
    } catch (error) {
        console.error('Delete booking error:', error);
        res.status(500).json({ error: 'Failed to delete booking' });
    }
};

/**
 * ============================================
 * VEHICLE MANAGEMENT
 * ============================================
 */

export const getAllVehicles = async (req: Request, res: Response) => {
    try {
        const { category, verified, page = 1, limit = 20 } = req.query;

        const filter: any = {};
        if (category) filter.category = category;
        if (verified !== undefined) filter.isVerified = verified === 'true';

        const skip = (Number(page) - 1) * Number(limit);

        const [vehicles, total] = await Promise.all([
            Vehicle.find(filter)
                .populate('riderId', 'name email phone')
                .populate('documents')
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: -1 }),
            Vehicle.countDocuments(filter)
        ]);

        res.json({
            vehicles,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get vehicles error:', error);
        res.status(500).json({ error: 'Failed to fetch vehicles' });
    }
};

export const verifyVehicle = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const vehicle = await Vehicle.findByIdAndUpdate(
            id,
            { isVerified: true },
            { new: true }
        );

        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        res.json({ message: 'Vehicle verified successfully', vehicle });
    } catch (error) {
        console.error('Verify vehicle error:', error);
        res.status(500).json({ error: 'Failed to verify vehicle' });
    }
};

/**
 * ============================================
 * DOCUMENT MANAGEMENT
 * ============================================
 */

export const getAllDocuments = async (req: Request, res: Response) => {
    try {
        const { status, type, page = 1, limit = 20 } = req.query;

        const filter: any = {};
        if (status) filter.status = status;
        if (type) filter.type = type;

        const skip = (Number(page) - 1) * Number(limit);

        const [documents, total] = await Promise.all([
            DocumentModel.find(filter)
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: -1 }),
            DocumentModel.countDocuments(filter)
        ]);

        res.json({
            documents,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get documents error:', error);
        res.status(500).json({ error: 'Failed to fetch documents' });
    }
};

export const verifyDocument = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const document = await DocumentModel.findByIdAndUpdate(
            id,
            { status: 'verified', verifiedAt: new Date() },
            { new: true }
        );

        if (!document) {
            return res.status(404).json({ error: 'Document not found' });
        }

        res.json({ message: 'Document verified successfully', document });
    } catch (error) {
        console.error('Verify document error:', error);
        res.status(500).json({ error: 'Failed to verify document' });
    }
};

export const rejectDocument = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { reason } = req.body;

        const document = await DocumentModel.findByIdAndUpdate(
            id,
            { status: 'rejected' },
            { new: true }
        );

        if (!document) {
            return res.status(404).json({ error: 'Document not found' });
        }

        res.json({ message: 'Document rejected successfully', document });
    } catch (error) {
        console.error('Reject document error:', error);
        res.status(500).json({ error: 'Failed to reject document' });
    }
};

/**
 * ============================================
 * TRANSACTION MANAGEMENT
 * ============================================
 */

export const getAllTransactions = async (req: Request, res: Response) => {
    try {
        const { type, status, page = 1, limit = 20 } = req.query;

        const filter: any = {};
        if (type) filter.type = type;
        if (status) filter.status = status;

        const skip = (Number(page) - 1) * Number(limit);

        const [transactions, total] = await Promise.all([
            Transaction.find(filter)
                .populate('userId', 'name email phone role')
                .populate('tripId')
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: -1 }),
            Transaction.countDocuments(filter)
        ]);

        res.json({
            transactions,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            }
        });
    } catch (error) {
        console.error('Get transactions error:', error);
        res.status(500).json({ error: 'Failed to fetch transactions' });
    }
};

/**
 * ============================================
 * NOTIFICATION MANAGEMENT
 * ============================================
 */

export const sendNotification = async (req: Request, res: Response) => {
    try {
        const { userIds, title, message, type } = req.body;

        const notifications = await Notification.insertMany(
            userIds.map((userId: string) => ({
                userId,
                title,
                message,
                type: type || 'info',
                isRead: false
            }))
        );

        res.json({
            message: 'Notifications sent successfully',
            count: notifications.length
        });
    } catch (error) {
        console.error('Send notification error:', error);
        res.status(500).json({ error: 'Failed to send notifications' });
    }
};

export const broadcastNotification = async (req: Request, res: Response) => {
    try {
        const { title, message, type, role } = req.body;

        const filter: any = {};
        if (role) filter.role = role;

        const users = await User.find(filter).select('_id');
        const userIds = users.map(u => u._id);

        const notifications = await Notification.insertMany(
            userIds.map(userId => ({
                userId,
                title,
                message,
                type: type || 'info',
                isRead: false
            }))
        );

        res.json({
            message: 'Broadcast notification sent successfully',
            count: notifications.length
        });
    } catch (error) {
        console.error('Broadcast notification error:', error);
        res.status(500).json({ error: 'Failed to broadcast notification' });
    }
};

/**
 * ============================================
 * PROMO MANAGEMENT
 * ============================================
 */

export const getAllPromos = async (req: Request, res: Response) => {
    try {
        const { page = 1, limit = 20 } = req.query;
        const skip = (Number(page) - 1) * Number(limit);

        const [promos, total] = await Promise.all([
            Promo.find()
                .skip(skip)
                .limit(Number(limit))
                .sort({ createdAt: -1 }),
            Promo.countDocuments()
        ]);

        res.json({ promos, pagination: { total, page, limit } });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch promos' });
    }
};

export const createPromo = async (req: Request, res: Response) => {
    try {
        const promo = await Promo.create(req.body);
        res.status(201).json({ message: 'Promo created successfully', promo });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create promo' });
    }
};

export const updatePromo = async (req: Request, res: Response) => {
    try {
        const promo = await Promo.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!promo) return res.status(404).json({ error: 'Promo not found' });
        res.json({ message: 'Promo updated successfully', promo });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update promo' });
    }
};

export const deletePromo = async (req: Request, res: Response) => {
    try {
        const promo = await Promo.findByIdAndDelete(req.params.id);
        if (!promo) return res.status(404).json({ error: 'Promo not found' });
        res.json({ message: 'Promo deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete promo' });
    }
};
