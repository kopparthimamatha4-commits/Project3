import { Request, Response } from 'express';
import { userService } from '../services/userService';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_key_123';

export const signup = async (req: Request, res: Response) => {
    try {
        const {
            name, email, phone, password, role,
            gender, city,
            // Driver specific
            licenseNumber, experience,
            // Rider Vehicle specific
            vehicleCategory, vehicleType, vehicleModel, vehicleNumber, fuelType, transmission
        } = req.body;

        if (!name || !email || !password || !phone || !gender) {
            return res.status(400).json({ error: 'Missing required fields (Name, Email, Password, Phone, Gender)' });
        }

        // Role-specific validation
        if (role === 'driver') {
            if (!city || !licenseNumber || !experience) {
                return res.status(400).json({ error: 'Drivers must provide City, License Number, and Experience.' });
            }
        } else if (role === 'rider') {
            // Riders now own the vehicle - check simplified validation if needed, or stick to strict
            if (!vehicleNumber || !vehicleModel || !vehicleCategory) {
                // Allow signup without it if not strictly required by UI rules? 
                // UI required them, so keep strict.
                return res.status(400).json({ error: 'Riders must provide Vehicle Model, Number and Category.' });
            }
        }

        const existingUser = await userService.findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const newUser = await userService.createUser({
            name,
            email,
            phone,
            password: passwordHash,
            role: role || 'rider',
            gender,
            city,
            licenseNumber,
            experience,
            vehicleCategory,
            vehicleType,
            vehicleModel,
            vehicleNumber,
            fuelType,
            transmission
        });

        // Convert to Object to safe-guard against Mongoose Document serialization issues
        const userObj = (newUser as any).toObject ? (newUser as any).toObject() : newUser;

        const token = jwt.sign(
            { id: userObj._id, email: userObj.email, role: userObj.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        const { password: _, ...userWithoutPassword } = userObj;

        res.status(201).json({
            user: userWithoutPassword,
            token
        });

    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        console.log(`🔐 Login attempt for: ${email}`);

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const trimmedEmail = email.trim();
        const user = await userService.findUserByEmail(trimmedEmail);

        if (!user) {
            console.log(`❌ User not found: ${trimmedEmail}`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Handle both 'password' (new) and 'passwordHash' (legacy) fields
        const storedHash = user.password || (user as any).passwordHash || '';
        console.log(`🔍 Found user, verifying password. Hash exists: ${!!storedHash}`);

        const isMatch = await bcrypt.compare(password, storedHash);

        if (!isMatch) {
            console.log(`❌ Password mismatch for: ${trimmedEmail}`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        console.log(`✅ Login successful for: ${trimmedEmail}`);
        const userObj = (user as any).toObject ? (user as any).toObject() : user;

        // Use either _id (Mongoose) or id (JSON store)
        const userId = userObj._id || userObj.id;

        const token = jwt.sign(
            { id: userId, email: userObj.email, role: userObj.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        // Remove sensitive fields
        const { password: _, passwordHash: __, ...userWithoutPassword } = userObj;

        res.json({
            user: userWithoutPassword,
            token
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const sendOtp = async (req: Request, res: Response) => {
    try {
        const { phone } = req.body;
        if (!phone) {
            return res.status(400).json({ error: 'Phone number is required' });
        }

        const otp = '123456';
        console.log(`[OTP] Sending ${otp} to ${phone}`);

        res.json({ message: 'OTP sent successfully', otp });
    } catch (error) {
        res.status(500).json({ error: 'Failed to send OTP' });
    }
};

export const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { phone, otp } = req.body;
        if (!phone || !otp) {
            return res.status(400).json({ error: 'Phone and OTP are required' });
        }

        if (otp === '123456') {
            const users = await userService.getUsers({ search: phone });
            const user = users.find(u => u.phone === phone);

            if (user) {
                const userObj = (user as any).toObject ? (user as any).toObject() : user;

                const token = jwt.sign(
                    { id: userObj._id, email: userObj.email, role: userObj.role },
                    JWT_SECRET,
                    { expiresIn: '30d' }
                );
                const { password: _, ...userWithoutPassword } = userObj;
                return res.json({ message: 'OTP verified', user: userWithoutPassword, token });
            }

            return res.json({ message: 'OTP verified successfully' });
        }

        res.status(400).json({ error: 'Invalid OTP' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to verify OTP' });
    }
};

export const resetPassword = async (req: Request, res: Response) => {
    try {
        const { phone, newPassword, otp } = req.body;

        if (otp !== '123456') {
            return res.status(400).json({ error: 'Invalid OTP' });
        }

        const users = await userService.getUsers({ search: phone });
        const user = users.find(u => u.phone === phone);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const passwordHash = await bcrypt.hash(newPassword, 10);
        await userService.updateUser((user as any)._id, { password: passwordHash });

        res.json({ message: 'Password reset successfully' });

    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
