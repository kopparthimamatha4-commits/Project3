import { Request, Response } from 'express';
import { JsonStore } from '../utils/jsonStore';

const settingsStore = new JsonStore<any>('user_settings.json');

export const getUserSettings = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const settings = await settingsStore.read();

        if (settings.userId !== userId) {
            return res.status(404).json({ error: 'Settings not found' });
        }

        res.json(settings);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
};

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        settings.profile = { ...settings.profile, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, profile: settings.profile });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
};

export const updatePreferences = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        settings.preferences = { ...settings.preferences, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, preferences: settings.preferences });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update preferences' });
    }
};

export const updateNotifications = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        settings.preferences.notifications = {
            ...settings.preferences.notifications,
            ...req.body
        };
        await settingsStore.write(settings);
        res.json({ success: true, notifications: settings.preferences.notifications });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update notifications' });
    }
};

export const updatePrivacy = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        settings.preferences.privacy = {
            ...settings.preferences.privacy,
            ...req.body
        };
        await settingsStore.write(settings);
        res.json({ success: true, privacy: settings.preferences.privacy });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update privacy' });
    }
};

export const updateSecurity = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        settings.security = { ...settings.security, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, security: settings.security });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update security' });
    }
};

export const addSavedAddress = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        const newAddress = {
            id: `ADDR-${Date.now().toString().slice(-6)}`,
            ...req.body
        };
        settings.savedAddresses.push(newAddress);
        await settingsStore.write(settings);
        res.json({ success: true, address: newAddress });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add address' });
    }
};

export const updateSavedAddress = async (req: Request, res: Response) => {
    try {
        const { addressId } = req.params;
        const settings = await settingsStore.read();
        const addressIndex = settings.savedAddresses.findIndex((a: any) => a.id === addressId);

        if (addressIndex === -1) {
            return res.status(404).json({ error: 'Address not found' });
        }

        settings.savedAddresses[addressIndex] = {
            ...settings.savedAddresses[addressIndex],
            ...req.body
        };

        await settingsStore.write(settings);
        res.json({ success: true, address: settings.savedAddresses[addressIndex] });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update address' });
    }
};

export const deleteSavedAddress = async (req: Request, res: Response) => {
    try {
        const { addressId } = req.params;
        const settings = await settingsStore.read();
        settings.savedAddresses = settings.savedAddresses.filter((a: any) => a.id !== addressId);
        await settingsStore.write(settings);
        res.json({ success: true, message: 'Address deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete address' });
    }
};

export const addEmergencyContact = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        const newContact = {
            id: `EC-${Date.now().toString().slice(-6)}`,
            ...req.body
        };
        settings.emergencyContacts.push(newContact);
        await settingsStore.write(settings);
        res.json({ success: true, contact: newContact });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add emergency contact' });
    }
};

export const deleteEmergencyContact = async (req: Request, res: Response) => {
    try {
        const { contactId } = req.params;
        const settings = await settingsStore.read();
        settings.emergencyContacts = settings.emergencyContacts.filter((c: any) => c.id !== contactId);
        await settingsStore.write(settings);
        res.json({ success: true, message: 'Emergency contact deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete emergency contact' });
    }
};

export const updateAppSettings = async (req: Request, res: Response) => {
    try {
        const settings = await settingsStore.read();
        settings.appSettings = { ...settings.appSettings, ...req.body };
        await settingsStore.write(settings);
        res.json({ success: true, appSettings: settings.appSettings });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update app settings' });
    }
};

export const changePassword = async (req: Request, res: Response) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // In a real app, verify current password
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Both passwords required' });
        }

        const settings = await settingsStore.read();
        settings.security.lastPasswordChange = new Date().toISOString();
        await settingsStore.write(settings);

        res.json({ success: true, message: 'Password changed successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to change password' });
    }
};

export const deleteAccount = async (req: Request, res: Response) => {
    try {
        // In a real app, this would delete the user account
        res.json({ success: true, message: 'Account deletion initiated' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete account' });
    }
};
