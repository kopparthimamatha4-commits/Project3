import { Request, Response } from 'express';
import { userService } from '../services/userService';
import User from '../models/User';

export const listUsers = async (req: Request, res: Response) => {
    try {
        const { role, verified, search } = req.query;

        const filter: any = {};
        if (role) filter.role = role as string;
        if (verified !== undefined) filter.isVerified = verified === 'true';
        if (search) filter.search = search as string;

        const users = await userService.getUsers(filter);

        // Remove passwords from response
        const sanitizedUsers = users.map(user => {
            const { password, ...rest } = user;
            return rest;
        });

        res.json({
            count: sanitizedUsers.length,
            users: sanitizedUsers
        });
    } catch (error) {
        console.error('Admin List Users Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getUserDetails = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await userService.findUserById(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const { password, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword });

    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const verifyUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // true to verify, false to unverify

        const updatedUser = await userService.updateUser(id, {
            isVerified: status === true
        });

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({
            message: `User ${status ? 'verified' : 'unverified'} successfully`,
            user: { id: (updatedUser as any)._id, isVerified: updatedUser.isVerified }
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const success = await userService.deleteUser(id);

        if (!success) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        const users = await userService.getUsers();

        const stats = {
            totalUsers: users.length,
            riders: users.filter(u => u.role === 'rider').length,
            drivers: users.filter(u => u.role === 'driver').length,
            verifiedDrivers: users.filter(u => u.role === 'driver' && u.isVerified).length,
            pendingDrivers: users.filter(u => u.role === 'driver' && !u.isVerified).length
        };

        res.json({ stats });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
