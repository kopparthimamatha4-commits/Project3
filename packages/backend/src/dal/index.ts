/**
 * Data Access Layer
 * Optimized queries to prevent overfetching and improve performance
 */

import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Vehicle from '../models/Vehicle';
import Document from '../models/Document';
import Booking from '../models/Booking';
import Earning from '../models/Earning';
import Location from '../models/Location';
import Notification from '../models/Notification';

/**
 * User Data Access
 */
export const userDAL = {
    /**
     * Find user by ID with minimal fields
     */
    findById: async (userId: string) => {
        return await User.findById(userId)
            .select('phone email role isVerified status')
            .lean();
    },

    /**
     * Find user by phone
     */
    findByPhone: async (phone: string) => {
        return await User.findOne({ phone })
            .select('phone email role isVerified status password')
            .lean();
    },

    /**
     * Update user
     */
    updateUser: async (userId: string, data: any) => {
        return await User.findByIdAndUpdate(
            userId,
            { $set: data },
            { new: true, runValidators: true }
        ).select('phone email role isVerified status');
    }
};

/**
 * Rider Profile Data Access
 */
export const riderProfileDAL = {
    /**
     * Get rider profile with populated vehicles and locations
     */
    getProfile: async (userId: string) => {
        return await RiderProfile.findOne({ userId })
            .populate({
                path: 'vehicles',
                select: 'vehicleModel brand year color plateNumber transmission isActive'
            })
            .populate({
                path: 'Locations',
                select: 'label customLabel address location'
            })
            .select('-__v')
            .lean();
    },

    /**
     * Get rider profile without populated fields (faster)
     */
    getProfileBasic: async (userId: string) => {
        return await RiderProfile.findOne({ userId })
            .select('name profileImage preferences emergencyContact joinedAt')
            .lean();
    },

    /**
     * Update rider profile
     */
    updateProfile: async (userId: string, data: any) => {
        return await RiderProfile.findOneAndUpdate(
            { userId },
            { $set: data },
            { new: true, runValidators: true, upsert: true }
        ).select('-__v');
    }
};

/**
 * Driver Profile Data Access
 */
export const driverProfileDAL = {
    /**
     * Get driver profile with populated documents
     */
    getProfile: async (userId: string) => {
        return await DriverProfile.findOne({ userId })
            .populate({
                path: 'documents',
                select: 'type status fileUrl expiryDate'
            })
            .select('-__v')
            .lean();
    },

    /**
     * Get driver profile without populated fields
     */
    getProfileBasic: async (userId: string) => {
        return await DriverProfile.findOne({ userId })
            .select('name profileImage experienceYears rating totalRatings isOnline currentLocation')
            .lean();
    },

    /**
     * Update driver profile
     */
    updateProfile: async (userId: string, data: any) => {
        return await DriverProfile.findOneAndUpdate(
            { userId },
            { $set: data },
            { new: true, runValidators: true, upsert: true }
        ).select('-__v');
    },

    /**
     * Update driver location
     */
    updateLocation: async (userId: string, location: any) => {
        return await DriverProfile.findOneAndUpdate(
            { userId },
            { $set: { currentLocation: location } },
            { new: true }
        ).select('currentLocation');
    },

    /**
     * Toggle online status
     */
    toggleStatus: async (userId: string, isOnline: boolean) => {
        return await DriverProfile.findOneAndUpdate(
            { userId },
            { $set: { isOnline } },
            { new: true }
        ).select('isOnline');
    }
};

/**
 * Vehicle Data Access
 */
export const vehicleDAL = {
    /**
     * Get all vehicles for a rider
     */
    getVehicles: async (riderId: string) => {
        return await Vehicle.find({ riderId, isActive: true })
            .select('-__v')
            .sort({ createdAt: -1 })
            .lean();
    },

    /**
     * Get single vehicle
     */
    getVehicle: async (vehicleId: string, riderId: string) => {
        return await Vehicle.findOne({ _id: vehicleId, riderId })
            .select('-__v')
            .lean();
    },

    /**
     * Create vehicle
     */
    createVehicle: async (data: any) => {
        const vehicle = await Vehicle.create(data);
        return vehicle.toObject();
    },

    /**
     * Update vehicle
     */
    updateVehicle: async (vehicleId: string, riderId: string, data: any) => {
        return await Vehicle.findOneAndUpdate(
            { _id: vehicleId, riderId },
            { $set: data },
            { new: true, runValidators: true }
        ).select('-__v');
    },

    /**
     * Delete vehicle (soft delete)
     */
    deleteVehicle: async (vehicleId: string, riderId: string) => {
        return await Vehicle.findOneAndUpdate(
            { _id: vehicleId, riderId },
            { $set: { isActive: false } },
            { new: true }
        );
    }
};

/**
 * Document Data Access
 */
export const documentDAL = {
    /**
     * Get all documents for a user
     */
    getDocuments: async (userId: string) => {
        return await Document.find({ userId })
            .select('-__v')
            .sort({ uploadedAt: -1 })
            .lean();
    },

    /**
     * Create document
     */
    createDocument: async (data: any) => {
        const document = await Document.create(data);
        return document.toObject();
    },

    /**
     * Update document
     */
    updateDocument: async (documentId: string, userId: string, data: any) => {
        return await Document.findOneAndUpdate(
            { _id: documentId, userId },
            { $set: data },
            { new: true, runValidators: true }
        ).select('-__v');
    },

    /**
     * Delete document
     */
    deleteDocument: async (documentId: string, userId: string) => {
        return await Document.findOneAndDelete({ _id: documentId, userId });
    }
};

/**
 * Booking Data Access
 */
export const bookingDAL = {
    /**
     * Get bookings with pagination
     */
    getBookings: async (userId: string, role: string, options: any = {}) => {
        const { status, limit = 20, page = 1 } = options;
        const query: any = role === 'rider' ? { riderId: userId } : { driverId: userId };

        if (status) query.status = status;

        const skip = (page - 1) * limit;

        const [bookings, total] = await Promise.all([
            Booking.find(query)
                .select('-__v')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Booking.countDocuments(query)
        ]);

        return { bookings, total };
    },

    /**
     * Get active booking
     */
    getActiveBooking: async (userId: string, role: string) => {
        const query: any = role === 'rider' ? { riderId: userId } : { driverId: userId };
        query.status = { $in: ['pending', 'accepted', 'in_progress'] };

        return await Booking.findOne(query)
            .select('-__v')
            .sort({ createdAt: -1 })
            .lean();
    },

    /**
     * Create booking
     */
    createBooking: async (data: any) => {
        const booking = await Booking.create(data);
        return booking.toObject();
    },

    /**
     * Update booking
     */
    updateBooking: async (bookingId: string, data: any) => {
        return await Booking.findByIdAndUpdate(
            bookingId,
            { $set: data },
            { new: true, runValidators: true }
        ).select('-__v');
    }
};

/**
 * Earnings Data Access
 */
export const earningsDAL = {
    /**
     * Get earnings with pagination
     */
    getEarnings: async (driverId: string, options: any = {}) => {
        const { status, limit = 20, page = 1, startDate, endDate } = options;
        const query: any = { driverId };

        if (status) query.status = status;
        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = new Date(startDate);
            if (endDate) query.createdAt.$lte = new Date(endDate);
        }

        const skip = (page - 1) * limit;

        const [earnings, total] = await Promise.all([
            Earning.find(query)
                .select('-__v')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Earning.countDocuments(query)
        ]);

        return { earnings, total };
    },

    /**
     * Get earnings summary
     */
    getSummary: async (driverId: string) => {
        const now = new Date();
        const todayStart = new Date(now.setHours(0, 0, 0, 0));
        const weekStart = new Date(now.setDate(now.getDate() - 7));
        const monthStart = new Date(now.setMonth(now.getMonth() - 1));

        const [today, week, month, lifetime] = await Promise.all([
            Earning.aggregate([
                { $match: { driverId, createdAt: { $gte: todayStart } } },
                { $group: { _id: null, total: { $sum: '$amount' }, trips: { $sum: 1 }, commission: { $sum: '$commission' }, net: { $sum: '$netAmount' } } }
            ]),
            Earning.aggregate([
                { $match: { driverId, createdAt: { $gte: weekStart } } },
                { $group: { _id: null, total: { $sum: '$amount' }, trips: { $sum: 1 }, commission: { $sum: '$commission' }, net: { $sum: '$netAmount' } } }
            ]),
            Earning.aggregate([
                { $match: { driverId, createdAt: { $gte: monthStart } } },
                { $group: { _id: null, total: { $sum: '$amount' }, trips: { $sum: 1 }, commission: { $sum: '$commission' }, net: { $sum: '$netAmount' } } }
            ]),
            Earning.aggregate([
                { $match: { driverId } },
                { $group: { _id: null, total: { $sum: '$amount' }, trips: { $sum: 1 }, commission: { $sum: '$commission' }, net: { $sum: '$netAmount' } } }
            ])
        ]);

        return {
            today: today[0] || { total: 0, trips: 0, commission: 0, net: 0 },
            week: week[0] || { total: 0, trips: 0, commission: 0, net: 0 },
            month: month[0] || { total: 0, trips: 0, commission: 0, net: 0 },
            lifetime: lifetime[0] || { total: 0, trips: 0, commission: 0, net: 0 }
        };
    }
};

/**
 * Location Data Access
 */
export const locationDAL = {
    /**
     * Get saved locations
     */
    getLocations: async (userId: string) => {
        return await Location.find({ userId })
            .select('-__v')
            .sort({ createdAt: -1 })
            .lean();
    },

    /**
     * Create location
     */
    createLocation: async (data: any) => {
        const location = await Location.create(data);
        return location.toObject();
    },

    /**
     * Update location
     */
    updateLocation: async (locationId: string, userId: string, data: any) => {
        return await Location.findOneAndUpdate(
            { _id: locationId, userId },
            { $set: data },
            { new: true, runValidators: true }
        ).select('-__v');
    },

    /**
     * Delete location
     */
    deleteLocation: async (locationId: string, userId: string) => {
        return await Location.findOneAndDelete({ _id: locationId, userId });
    }
};

/**
 * Notification Data Access
 */
export const notificationDAL = {
    /**
     * Get notifications with pagination
     */
    getNotifications: async (userId: string, options: any = {}) => {
        const { limit = 20, page = 1, unreadOnly = false } = options;
        const query: any = { userId };

        if (unreadOnly) query.isRead = false;

        const skip = (page - 1) * limit;

        const [notifications, total, unreadCount] = await Promise.all([
            Notification.find(query)
                .select('-__v')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Notification.countDocuments(query),
            Notification.countDocuments({ userId, isRead: false })
        ]);

        return { notifications, total, unreadCount };
    },

    /**
     * Mark as read
     */
    markAsRead: async (notificationId: string, userId: string) => {
        return await Notification.findOneAndUpdate(
            { _id: notificationId, userId },
            { $set: { isRead: true } },
            { new: true }
        );
    },

    /**
     * Mark all as read
     */
    markAllAsRead: async (userId: string) => {
        return await Notification.updateMany(
            { userId, isRead: false },
            { $set: { isRead: true } }
        );
    },

    /**
     * Delete notification
     */
    deleteNotification: async (notificationId: string, userId: string) => {
        return await Notification.findOneAndDelete({ _id: notificationId, userId });
    }
};
