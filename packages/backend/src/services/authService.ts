import OTP from '../models/OTP';
import User, { IUser } from '../models/User';
import jwt from 'jsonwebtoken';

export const generateOTP = async (phoneNumber: string): Promise<string> => {
    // 1. Generate random 6-digit number
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 2. Save to DB (upsert)
    // We delete old OTPs for this number first to avoid clutter/confusion
    await OTP.deleteMany({ phoneNumber });

    await OTP.create({
        phoneNumber,
        otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000) // 5 mins
    });

    return otp;
};

export const verifyOTP = async (phoneNumber: string, otpInput: string): Promise<boolean> => {
    const record = await OTP.findOne({ phoneNumber, otp: otpInput });

    if (!record) return false;

    if (record.expiresAt < new Date()) {
        await OTP.deleteOne({ _id: record._id });
        return false;
    }

    // Success - delete used OTP
    await OTP.deleteOne({ _id: record._id });
    return true;
};

export const generateToken = (userId: string, role: string, name?: string, email?: string) => {
    return jwt.sign({ id: userId, role, name, email }, process.env.JWT_SECRET || 'fallbacksecret', {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    } as jwt.SignOptions);
};

export const findOrCreateUser = async (phone: string, role?: string): Promise<IUser | null> => {
    // This is for the scenario where a user enters phone, verifies OTP, and we check if they exist
    // If they strictly need a separate Signup flow, we return null if not found.
    return await User.findOne({ phone });
};
