import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';

const JWT_SECRET = process.env.JWT_SECRET || 'fallbacksecret';
const JWT_EXPIRES_IN = '7d';

const generateToken = (id: string, role: string) => {
    return jwt.sign({ id, role }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
};

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, phone, password, role } = req.body;

        // Check if user exists
        const userExists = await User.findOne({ $or: [{ email }, { phone }] });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            role: (role || 'rider').toUpperCase(),
            isVerified: true,
            status: 'ACTIVE'
        });

        // Create Profile based on role
        let profile;
        if (user.role === 'RIDER') {
            profile = await RiderProfile.create({
                userId: user._id,
                name: user.name,
                profileImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`
            });
        } else if (user.role === 'DRIVER') {
            profile = await DriverProfile.create({
                userId: user._id,
                name: user.name,
                profileImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`
            });
        }

        const token = generateToken((user._id as any).toString(), user.role);

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                isVerified: user.isVerified,
                status: user.status
            },
            profile
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { identifier, password } = req.body; // identifier can be email or phone

        // Find user and include password
        const user = await User.findOne({
            $or: [{ email: identifier }, { phone: identifier }]
        }).select('+password');

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password!);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Fetch profile
        let profile;
        if (user.role === 'RIDER') {
            profile = await RiderProfile.findOne({ userId: user._id });
        } else if (user.role === 'DRIVER') {
            profile = await DriverProfile.findOne({ userId: user._id });
        }

        const token = generateToken((user._id as any).toString(), user.role);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                isVerified: user.isVerified,
                status: user.status
            },
            profile
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getMe = async (req: any, res: Response) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        let profile;
        if (user.role === 'RIDER') {
            profile = await RiderProfile.findOne({ userId: user._id }).populate('savedLocations');
        } else if (user.role === 'DRIVER') {
            profile = await DriverProfile.findOne({ userId: user._id }).populate('vehicleId');
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                isVerified: user.isVerified,
                status: user.status
            },
            profile
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Placeholder for OTP logic - in real apps this would use SMS gateway
export const requestOtp = async (req: Request, res: Response) => {
    const { phone } = req.body;
    // For demo/dev: 123456
    res.json({ success: true, message: 'OTP sent successfully', dev_otp: '123456' });
};

export const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { phone, otp, role } = req.body;

        if (otp !== '123456') {
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        let user = await User.findOne({ phone });

        if (!user) {
            // This is actually a new user registration start
            return res.json({ success: true, isNewUser: true, phone });
        }

        // Fetch profile
        let profile;
        if (user.role === 'RIDER') {
            profile = await RiderProfile.findOne({ userId: user._id });
        } else if (user.role === 'DRIVER') {
            profile = await DriverProfile.findOne({ userId: user._id });
        }

        const token = generateToken((user._id as any).toString(), user.role);

        res.json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                isVerified: user.isVerified,
                status: user.status
            },
            profile
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
