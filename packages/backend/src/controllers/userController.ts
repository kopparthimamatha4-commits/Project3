
import { Request, Response } from 'express';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Location from '../models/Location';
import Vehicle from '../models/Vehicle';
import Notification from '../models/Notification';
import Transaction from '../models/Transaction';


// Get User Profile (Basic)
export const getUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const user = await User.findById(userId).select('-password');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Update User Profile
export const updateUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const updates = req.body;
        const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ success: true, data: updatedUser });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== SAVED PLACES =====
export const getSavedPlaces = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const locations = await Location.find({ userId });
        res.json({ success: true, data: locations });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const { name, address, coordinates, type } = req.body;

        const location = await Location.create({
            userId,
            name,
            address,
            coordinates,
            type
        });

        res.json({ success: true, data: location });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removeSavedPlace = async (req: Request, res: Response) => {
    try {
        const placeId = req.params.placeId;
        await Location.findByIdAndDelete(placeId);
        res.json({ success: true, message: 'Location deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== PAYMENT METHODS =====
export const getPaymentMethods = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const user = await User.findById(userId).select('paymentMethods');
        res.json({ success: true, data: user?.paymentMethods || [] });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addPaymentMethod = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const newMethod = { ...req.body, id: `pm_${Date.now()}` };
        if (!user.paymentMethods) user.paymentMethods = [];
        user.paymentMethods.push(newMethod);
        await user.save();

        res.json({ success: true, data: newMethod });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removePaymentMethod = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const { methodId } = req.params;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        user.paymentMethods = (user.paymentMethods || []).filter((m: any) => m.id !== methodId);
        await user.save();

        res.json({ success: true, message: 'Payment method removed' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};


// ===== WALLET =====
export const getUserWallet = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const user = await User.findById(userId).select('walletBalance');
        res.json({ success: true, data: { balance: user?.walletBalance || 0, currency: 'INR' } });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addMoneyToWallet = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const { amount, method } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });

        user.walletBalance = (user.walletBalance || 0) + amount;
        await user.save();

        await Transaction.create({
            userId,
            amount,
            type: 'credit',
            title: 'Wallet Top-up',
            method: method || 'UPI',
            status: 'completed'
        });

        res.json({ success: true, data: { balance: user.walletBalance, message: 'Funds added successfully' } });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== VEHICLES =====
export const getVehicles = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const vehicles = await Vehicle.find({ riderId: userId }).populate('documents');
        res.json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addVehicle = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const vehicleData = { ...req.body, riderId: userId };

        const vehicle = await Vehicle.create(vehicleData);

        // Also add to RiderProfile.vehicles array
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $push: { vehicles: vehicle._id } }
        );

        res.json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateVehicle = async (req: Request, res: Response) => {
    try {
        const { vehicleId } = req.params;
        const updates = req.body;
        const vehicle = await Vehicle.findByIdAndUpdate(vehicleId, updates, { new: true });
        if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });
        res.json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removeVehicle = async (req: Request, res: Response) => {
    try {
        const { vehicleId } = req.params;
        const userId = (req as any).user?.id;

        await Vehicle.findByIdAndDelete(vehicleId);
        await RiderProfile.findOneAndUpdate({ userId }, { $pull: { vehicles: vehicleId } });

        res.json({ success: true, message: 'Vehicle removed' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== SETTINGS =====
export const updateSettings = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.role === 'RIDER') {
            await RiderProfile.findOneAndUpdate(
                { userId },
                { preferences: req.body },
                { new: true }
            );
        } else if (user.role === 'DRIVER') {
            await DriverProfile.findOneAndUpdate(
                { userId },
                { preferences: req.body },
                { new: true }
            );
        }

        res.json({ success: true, data: req.body });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updatePreferences = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });
        const preferences = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.role === 'RIDER') {
            await RiderProfile.findOneAndUpdate(
                { userId },
                { preferences },
                { new: true, upsert: true }
            );
        } else if (user.role === 'DRIVER') {
            await DriverProfile.findOneAndUpdate(
                { userId },
                { preferences },
                { new: true, upsert: true }
            );
        }

        res.json({ success: true, data: preferences });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};


export const getUserNotifications = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        const notifications = await Notification.find({ userId }).sort({ createdAt: -1 }).limit(50);
        res.json({ success: true, data: notifications });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

