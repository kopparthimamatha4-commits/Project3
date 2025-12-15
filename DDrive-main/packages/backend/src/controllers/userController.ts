import { Request, Response } from 'express';
import { userService } from '../services/userService';

export const getUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1'; // Mock auth
        const user = await userService.findUserById(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Don't send password hash
        const { passwordHash, ...userProfile } = user;
        res.json(userProfile);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateUserProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const updates = req.body;

        if (req.file) {
            updates.profileImage = req.file.filename;
        }

        const updatedUser = await userService.updateUser(userId, updates);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        const { passwordHash, ...userProfile } = updatedUser;
        res.json(userProfile);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Saved Places
export const getSavedPlaces = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const user = await userService.findUserById(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user.savedPlaces || []);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const { name, address, type } = req.body;

        const updatedUser = await userService.addSavedPlace(userId, { name, address, type });

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.savedPlaces);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removeSavedPlace = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const placeId = req.params.placeId;

        const updatedUser = await userService.removeSavedPlace(userId, placeId);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.savedPlaces);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Payment Methods
export const getPaymentMethods = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const user = await userService.findUserById(userId);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user.paymentMethods || []);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const addPaymentMethod = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const { type, name, detail } = req.body;

        const updatedUser = await userService.addPaymentMethod(userId, { type, name, detail });

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.paymentMethods);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removePaymentMethod = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const methodId = req.params.methodId;

        const updatedUser = await userService.removePaymentMethod(userId, methodId);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.paymentMethods);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Wallet
// Wallet
export const addMoneyToWallet = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const { amount } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }

        const updatedUser = await userService.updateBalance(userId, amount);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ balance: updatedUser.walletBalance });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Vehicles
export const addVehicle = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleData = req.body;
        const files = req.files as { [fieldname: string]: Express.Multer.File[] };

        if (files) {
            if (files['rc'] && files['rc'][0]) {
                vehicleData.documents = { ...vehicleData.documents, rc: files['rc'][0].filename };
            }
            if (files['image'] && files['image'][0]) {
                vehicleData.vehicleImage = files['image'][0].filename;
            }
        }

        const updatedUser = await userService.addVehicle(userId, vehicleData);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.vehicles);
    } catch (error) {
        console.error('Add/Update Vehicle Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateVehicle = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleId = req.params.vehicleId;
        const updates = req.body;
        const files = req.files as { [fieldname: string]: Express.Multer.File[] };

        if (files) {
            if (files['rc'] && files['rc'][0]) {
                updates.documents = { ...(updates.documents || {}), rc: files['rc'][0].filename };
            }
            if (files['image'] && files['image'][0]) {
                updates.vehicleImage = files['image'][0].filename;
            }
        }

        const updatedUser = await userService.updateVehicle(userId, vehicleId, updates);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User or Vehicle not found' });
        }

        res.json(updatedUser.vehicles);
    } catch (error) {
        console.error('Update Vehicle Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const removeVehicle = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const vehicleId = req.params.vehicleId;

        const updatedUser = await userService.removeVehicle(userId, vehicleId);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.vehicles);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updatePreferences = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const preferences = req.body;

        const updatedUser = await userService.updatePreferences(userId, preferences);

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(updatedUser.preferences);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Data Endpoints for Dashboard
export const getUserNotifications = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const notifications = await userService.getUserNotifications(userId);
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getUserWallet = async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId || '1';
        const wallet = await userService.getUserWallet(userId);
        res.json(wallet);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
