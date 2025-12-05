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
