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
            // Riders now own the vehicle
            if (!vehicleNumber || !vehicleModel || !vehicleCategory) {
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

        const token = jwt.sign(
            { id: newUser.id, email: newUser.email, role: newUser.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        const { password: _, ...userWithoutPassword } = newUser;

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
        console.log('Login attempt:', { email, passwordProvided: !!password });

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const user = await userService.findUserByEmail(email);
        if (!user) {
            console.log(`Login failed: User not found for email '${email}'`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password || '');
        if (!isMatch) {
            console.log(`Login failed: Password mismatch for user '${email}'`);
            console.log(`Debug: Hash in DB: ${(user.password || '').substring(0, 10)}...`);
            console.log(`Debug: Provided Password Length: ${password.length}`);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        const { password: _, ...userWithoutPassword } = user;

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

        // Static OTP for Prototype
        // In pending phase: Generate 123456
        const otp = '123456';

        // In real impl: store OTP in DB/Redis with expiry
        console.log(`[OTP] Sending ${otp} to ${phone}`);

        res.json({ message: 'OTP sent successfully', otp }); // Returning OTP for dev/testing ease if needed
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

        // Static check
        if (otp === '123456') {
            // If this is a login attempt via OTP, we should return the user token
            // Check if user exists with this phone
            const users = await userService.getUsers({ search: phone });
            // Exact phone match
            const user = users.find(u => u.phone === phone);

            if (user) {
                const token = jwt.sign(
                    { id: user.id, email: user.email, role: user.role },
                    JWT_SECRET,
                    { expiresIn: '30d' }
                );
                const { password: _, ...userWithoutPassword } = user;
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

        // Re-verify OTP to be safe (or use a temp token from verify step)
        if (otp !== '123456') {
            return res.status(400).json({ error: 'Invalid OTP' });
        }

        const users = await userService.getUsers({ search: phone });
        const user = users.find(u => u.phone === phone);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const passwordHash = await bcrypt.hash(newPassword, 10);
        await userService.updateUser(user.id, { password: passwordHash });

        res.json({ message: 'Password reset successfully' });

    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
