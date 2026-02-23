import { Request, Response } from 'express';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import bcrypt from 'bcryptjs';

// Helper to get user ID and role from request
const getAuthInfo = (req: Request) => ({
    userId: (req as any).user?.id,
    role: (req as any).user?.role
});

export const getUserSettings = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);
        if (!userId) return res.status(401).json({ error: 'Unauthorized' });

        const user = await User.findById(userId).select('-password');
        if (!user) return res.status(404).json({ error: 'User not found' });

        let profile: any;
        if (role === 'driver') {
            profile = await DriverProfile.findOne({ userId });
        } else {
            profile = await RiderProfile.findOne({ userId });
        }

        res.json({
            success: true,
            data: {
                user,
                profile,
                preferences: profile?.preferences || {},
                savedAddresses: user.savedPlaces || [],
                emergencyContact: profile?.emergencyContact || {}
            }
        });
    } catch (error) {
        console.error('Get settings error:', error);
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
};

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);
        const { name, email, profileImage } = req.body;

        // Update User
        await User.findByIdAndUpdate(userId, { name, email });

        // Update Profile
        if (role === 'driver') {
            await DriverProfile.findOneAndUpdate({ userId }, { name, profileImage });
        } else {
            await RiderProfile.findOneAndUpdate({ userId }, { name, profileImage });
        }

        res.json({ success: true, message: 'Profile updated successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
};

export const updatePreferences = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);
        const updates = req.body;

        if (role === 'driver') {
            await DriverProfile.findOneAndUpdate({ userId }, { $set: { preferences: updates } });
        } else {
            await RiderProfile.findOneAndUpdate({ userId }, { $set: { preferences: updates } });
        }

        res.json({ success: true, message: 'Preferences updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update preferences' });
    }
};

export const updateNotifications = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);
        const { enabled } = req.body;

        if (role === 'driver') {
            await DriverProfile.findOneAndUpdate(
                { userId },
                { $set: { 'preferences.notifications': enabled } }
            );
        } else {
            await RiderProfile.findOneAndUpdate(
                { userId },
                { $set: { 'preferences.notificationEnabled': enabled } }
            );
        }

        res.json({ success: true, message: 'Notification settings updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update notifications' });
    }
};

export const updatePrivacy = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);
        // Privacy settings could be added to models if needed. 
        // For now, we'll store them in preferences.
        const privacyUpdates = req.body;

        if (role === 'driver') {
            await DriverProfile.findOneAndUpdate(
                { userId },
                { $set: { 'preferences.privacy': privacyUpdates } }
            );
        } else {
            await RiderProfile.findOneAndUpdate(
                { userId },
                { $set: { 'preferences.privacy': privacyUpdates } }
            );
        }

        res.json({ success: true, message: 'Privacy settings updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update privacy' });
    }
};

export const updateSecurity = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuthInfo(req);
        // Security updates like 2FA could go here.
        res.json({ success: true, message: 'Security settings updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update security' });
    }
};

export const addSavedAddress = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuthInfo(req);
        const newAddress = {
            id: `ADDR-${Date.now().toString().slice(-6)}`,
            ...req.body
        };

        await User.findByIdAndUpdate(userId, {
            $push: { savedPlaces: newAddress }
        });

        res.json({ success: true, address: newAddress });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add address' });
    }
};

export const updateSavedAddress = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuthInfo(req);
        const { addressId } = req.params;
        const updates = req.body;

        await User.updateOne(
            { _id: userId, 'savedPlaces.id': addressId },
            { $set: { 'savedPlaces.$': { ...updates, id: addressId } } }
        );

        res.json({ success: true, message: 'Address updated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update address' });
    }
};

export const deleteSavedAddress = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuthInfo(req);
        const { addressId } = req.params;

        await User.findByIdAndUpdate(userId, {
            $pull: { savedPlaces: { id: addressId } }
        });

        res.json({ success: true, message: 'Address deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete address' });
    }
};

export const addEmergencyContact = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);
        const contact = req.body;

        if (role === 'driver') {
            await DriverProfile.findOneAndUpdate({ userId }, { emergencyContact: contact });
        } else {
            await RiderProfile.findOneAndUpdate({ userId }, { emergencyContact: contact });
        }

        res.json({ success: true, contact });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add emergency contact' });
    }
};

export const deleteEmergencyContact = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);

        if (role === 'driver') {
            await DriverProfile.findOneAndUpdate({ userId }, { $unset: { emergencyContact: 1 } });
        } else {
            await RiderProfile.findOneAndUpdate({ userId }, { $unset: { emergencyContact: 1 } });
        }

        res.json({ success: true, message: 'Emergency contact deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete emergency contact' });
    }
};

export const changePassword = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuthInfo(req);
        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(userId).select('+password');
        if (!user) return res.status(404).json({ error: 'User not found' });

        const isMatch = await bcrypt.compare(currentPassword, user.password || '');
        if (!isMatch) {
            return res.status(400).json({ error: 'Incorrect current password' });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to change password' });
    }
};

export const deleteAccount = async (req: Request, res: Response) => {
    try {
        const { userId, role } = getAuthInfo(req);

        // In a real app, you might want to soft delete or archive data
        await User.findByIdAndDelete(userId);
        if (role === 'driver') {
            await DriverProfile.findOneAndDelete({ userId });
        } else {
            await RiderProfile.findOneAndDelete({ userId });
        }

        res.json({ success: true, message: 'Account deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete account' });
    }
};

