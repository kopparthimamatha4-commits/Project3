
import { Request, Response } from 'express';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Location from '../models/Location';
import Vehicle from '../models/Vehicle';
import Notification from '../models/Notification';

// Get User Profile (Basic)
export const getUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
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
        const userId = req.params.userId || '1';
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

// ===== SAVED PLACES (Now in Location collection) =====
export const getSavedPlaces = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const locations = await Location.find({ userId });
        res.json({ success: true, data: locations });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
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

// ===== PAYMENT METHODS (Stub - can be separate collection if needed) =====
export const getPaymentMethods = async (req: Request, res: Response) => {
    try {
        // TODO: Implement PaymentMethod collection if needed
        res.json({ success: true, data: [] });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addPaymentMethod = async (req: Request, res: Response) => {
    try {
        // TODO: Implement
        res.json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removePaymentMethod = async (req: Request, res: Response) => {
    try {
        // TODO: Implement
        res.json({ success: true, message: 'Payment method removed' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== WALLET (Stub - can be separate Wallet/Transaction collection) =====
export const getWalletBalance = async (req: Request, res: Response) => {
    try {
        // TODO: Implement Wallet collection
        res.json({ success: true, data: { balance: 0 } });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addWalletFunds = async (req: Request, res: Response) => {
    try {
        // TODO: Implement
        res.json({ success: true, data: { balance: 0 } });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== VEHICLES (Rider-owned, now in Vehicle collection) =====
export const getVehicles = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const vehicles = await Vehicle.find({ riderId: userId }).populate('documents');
        res.json({ success: true, data: vehicles });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addVehicle = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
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

export const removeVehicle = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleId = req.params.vehicleId;

        await Vehicle.findByIdAndDelete(vehicleId);

        // Remove from RiderProfile
        await RiderProfile.findOneAndUpdate(
            { userId },
            { $pull: { vehicles: vehicleId } }
        );

        res.json({ success: true, message: 'Vehicle removed' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// ===== SETTINGS (Can be embedded in User or separate) =====
export const updateSettings = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';

        // For now, store in RiderProfile or DriverProfile preferences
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

// ===== ADDITIONAL MISSING FUNCTIONS =====

export const updateVehicle = async (req: Request, res: Response) => {
    try {
        const vehicleId = req.params.vehicleId;
        const updates = req.body;

        const vehicle = await Vehicle.findByIdAndUpdate(vehicleId, updates, { new: true });

        if (!vehicle) {
            return res.status(404).json({ error: 'Vehicle not found' });
        }

        res.json({ success: true, data: vehicle });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updatePreferences = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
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
        const userId = req.params.userId || '1';
        const notifications = await Notification.find({ userId }).sort({ createdAt: -1 }).limit(50);
        res.json({ success: true, data: notifications });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getUserWallet = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        // TODO: Implement proper Wallet collection
        // For now, return mock data
        res.json({ success: true, data: { balance: 0, currency: 'INR' } });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addMoneyToWallet = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const { amount } = req.body;

        // TODO: Implement proper Wallet transaction
        res.json({ success: true, data: { balance: amount, message: 'Funds added successfully' } });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
