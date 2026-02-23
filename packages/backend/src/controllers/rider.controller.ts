
import { Request, Response } from 'express';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import Trip from '../models/Trip';
import Transaction from '../models/Transaction';
import Location from '../models/Location';

// Helper to get User ID
const getUserId = (req: Request): string | null => {
    return (req as any).user?.id || null;
};

export const getDashboardData = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const totalRides = await Trip.countDocuments({ rider: userId, status: 'COMPLETED' });

        // Calculate total spent
        const completedTrips = await Trip.find({ rider: userId, status: 'COMPLETED' }).select('fare distance');
        const totalSpent = completedTrips.reduce((sum, trip) => sum + (trip.fare || 0), 0);
        const totalDistance = completedTrips.reduce((sum, trip) => sum + (trip.distance || 0), 0);

        // This month
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);
        const thisMonthRides = await Trip.countDocuments({
            rider: userId,
            status: 'COMPLETED',
            createdAt: { $gte: startOfMonth }
        });

        const recentRides = await Trip.find({ rider: userId })
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            success: true,
            data: {
                stats: {
                    totalRides,
                    thisMonth: thisMonthRides,
                    totalSpent,
                    avgRating: 5.0
                },
                recentRides,
                activitySummary: {
                    period: 'all-time',
                    totalRides,
                    totalDistance: `${totalDistance.toFixed(1)} km`,
                    totalSpent: `₹${totalSpent}`
                }
            }
        });
    } catch (error) {
        console.error('Dashboard Error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
};

export const getRiderProfile = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const user = await User.findById(userId);
        const profile = await RiderProfile.findOne({ userId }).populate({
            path: 'vehicles',
            populate: { path: 'documents' }
        }).populate('savedLocations');

        if (!user || !profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }

        res.json({
            success: true,
            data: {
                id: user._id,
                name: profile.name,
                email: user.email,
                phone: user.phone,
                profileImage: profile.profileImage,
                rating: 5.0,
                joinedAt: profile.joinedAt,
                riderProfile: {
                    emergencyContact: profile.emergencyContact || {},
                    vehicles: profile.vehicles,
                    savedLocations: profile.savedLocations
                }
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile' });
    }
};

export const updateRiderProfile = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const updates = req.body;
        // Prevent updating sensitive fields if necessary

        await RiderProfile.findOneAndUpdate({ userId }, updates, { new: true });

        res.json({ success: true, message: 'Profile updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
};

export const getWalletBalance = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        // Calculate balance from transactions
        const transactions = await Transaction.find({ userId });
        const balance = transactions.reduce((acc, txn) => {
            return txn.type === 'CREDIT' ? acc + txn.amount : acc - txn.amount;
        }, 0);

        res.json({ success: true, data: { balance, currency: 'INR' } });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch wallet balance' });
    }
};

export const getWalletTransactions = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const transactions = await Transaction.find({ userId }).sort({ createdAt: -1 });
        res.json({ success: true, data: transactions });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
}

export const addMoneyToWallet = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const { amount } = req.body;
        await Transaction.create({
            userId,
            amount: Number(amount),
            type: 'CREDIT',
            title: 'Wallet Top-up',
            description: 'Added money to wallet',
            method: 'online',
            status: 'SUCCESS'
        });

        res.json({ success: true, message: 'Funds added' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add funds' });
    }
};

export const getSettings = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const profile = await RiderProfile.findOne({ userId });
        res.json({
            success: true,
            data: profile?.preferences || { language: 'en', notificationEnabled: true }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
};

export const updateSettings = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const settings = req.body;
        await RiderProfile.findOneAndUpdate(
            { userId },
            { preferences: settings },
            { new: true }
        );

        res.json({ success: true, message: 'Settings updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update settings' });
    }
};

export const getRides = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const rides = await Trip.find({ rider: userId }).sort({ createdAt: -1 });
        res.json({ success: true, data: rides });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

export const getRideById = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const trip = await Trip.findOne({ _id: req.params.id, rider: userId });
        if (!trip) return res.status(404).json({ error: 'Trip not found' });

        res.json({ success: true, data: trip });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

// Aliases for compatibility if needed or additional placeholders
export const getProfile = getRiderProfile;
export const updateProfile = updateRiderProfile;

export const getNearbyDrivers = async (req: Request, res: Response) => {
    // Mock for MVP or query active drivers
    res.json({ success: true, data: { drivers: [] } });
};

export const getPoiSuggestions = async (req: Request, res: Response) => {
    res.json({ success: true, data: { suggestions: [] } });
};

export const getReverseGeocode = async (req: Request, res: Response) => {
    res.json({ success: true, data: { address: 'Mock Address', name: 'Mock Location' } });
};

export const getNotifications = async (req: Request, res: Response) => {
    res.json({ success: true, data: [] });
};

export const markNotificationAsRead = async (req: Request, res: Response) => {
    res.json({ success: true, message: 'Notification marked as read' });
};

export const deleteNotification = async (req: Request, res: Response) => {
    res.json({ success: true, message: 'Notification deleted' });
};

export const rateRide = async (req: Request, res: Response) => {
    res.json({ success: true, message: 'Ride rated' });
};

export const cancelRide = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const { tripId, reason } = req.body;
        // In reality, check if logic allows cancellation
        await Trip.findOneAndUpdate(
            { _id: tripId, rider: userId },
            { status: 'CANCELLED', cancelledBy: 'rider', cancellationReason: reason || 'User requested' }
        );

        res.json({ success: true, message: 'Ride cancelled' });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

export const addSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

        const { name, address, coordinates, type } = req.body;
        const location = await Location.create({
            userId,
            name,
            address,
            coordinates,
            type: type || 'other'
        });

        // Push to profile
        await RiderProfile.findOneAndUpdate({ userId }, { $push: { savedLocations: location._id } });

        res.json({ success: true, message: 'Place added', data: location });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

export const updateSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        const { placeId } = req.params;
        await Location.findOneAndUpdate({ _id: placeId, userId }, req.body);
        res.json({ success: true, message: 'Place updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

export const deleteSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = getUserId(req);
        const { placeId } = req.params;
        await Location.findOneAndDelete({ _id: placeId, userId });
        // Pull from profile
        await RiderProfile.findOneAndUpdate({ userId }, { $pull: { savedLocations: placeId } });
        res.json({ success: true, message: 'Place deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed' });
    }
};

export const getWallet = getWalletBalance;

export const submitSupportTicket = async (req: Request, res: Response) => {
    res.json({ success: true, message: 'Ticket submitted' });
};

export const getSupportTickets = async (req: Request, res: Response) => {
    res.json({ success: true, data: [] });
};
