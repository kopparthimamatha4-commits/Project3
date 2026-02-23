import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import * as authService from '../services/authService';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';


// --- 1. Request OTP ---
export const requestOTP = async (req: Request, res: Response) => {
    try {
        const { phone } = req.body;
        if (!phone) {
            res.status(400).json({ success: false, message: 'Phone number is required' });
            return;
        }

        const otp = await authService.generateOTP(phone);

        // In production, integrate SMS API here (Twilio/Msg91)
        console.log(`[DEV OTP] for ${phone}: ${otp}`);

        res.status(200).json({
            success: true,
            message: 'OTP sent successfully',
            // DEV ONLY: Return OTP in response for easy testing
            dev_otp: otp
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- 2. Verify OTP & Login/Signup ---
export const verifyOTP = async (req: Request, res: Response) => {
    try {
        const { phone, otp, role } = req.body;

        const isValid = await authService.verifyOTP(phone, otp);
        if (!isValid) {
            return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
        }

        // Check if user exists
        let user = await User.findOne({ phone });

        if (!user) {
            // New user - need role to create account
            if (!role) {
                return res.status(200).json({
                    success: true,
                    isNewUser: true,
                    message: 'User does not exist. Please complete signup.'
                });
            }

            // Create new user
            user = await User.create({
                phone,
                role,
                isVerified: true,
                status: 'ACTIVE'
            });

            // Create corresponding profile
            if (role === 'RIDER') {
                await RiderProfile.create({
                    userId: user._id,
                    name: 'New Rider', // Placeholder, will be updated
                    joinedAt: new Date()
                });
            } else if (role === 'DRIVER') {
                await DriverProfile.create({
                    userId: user._id,
                    name: 'New Driver', // Placeholder, will be updated
                    experienceYears: 0,
                    transmissionExpertise: 'BOTH',
                    rating: 5.0,
                    totalRatings: 0,
                    isOnline: false,
                    joinedAt: new Date()
                });
            }
        } else {
            // User exists, but check if they are switching roles (e.g. Rider -> Driver)
            if (role && user.role !== role) {
                console.log(`[Auth] User ${user.phone} switching role from ${user.role} to ${role}`);
                user.role = role;
                await user.save();

                // Ensure profile exists for the new role
                if (role === 'RIDER') {
                    const profileExists = await RiderProfile.findOne({ userId: user._id });
                    if (!profileExists) {
                        await RiderProfile.create({
                            userId: user._id,
                            name: 'New Rider',
                            joinedAt: new Date()
                        });
                    }
                } else if (role === 'DRIVER') {
                    const profileExists = await DriverProfile.findOne({ userId: user._id });
                    if (!profileExists) {
                        await DriverProfile.create({
                            userId: user._id,
                            name: 'New Driver',
                            experienceYears: 0,
                            transmissionExpertise: 'BOTH',
                            rating: 5.0,
                            totalRatings: 0,
                            isOnline: false,
                            joinedAt: new Date()
                        });
                    }
                }
            }
        }

        // Get profile data
        let profileData: any = null;
        if (user.role === 'RIDER') {
            profileData = await RiderProfile.findOne({ userId: user._id });
        } else if (user.role === 'DRIVER') {
            profileData = await DriverProfile.findOne({ userId: user._id });
        }

        // Generate Token
        const token = authService.generateToken((user as any)._id.toString(), (user as any).role, (profileData as any)?.name || (user as any).name, (user as any).email);

        res.status(200).json({
            success: true,
            token,
            user: {
                id: (user as any)._id,
                phone: (user as any).phone,
                email: (user as any).email,
                role: (user as any).role,
                isVerified: (user as any).isVerified,
                status: (user as any).status,
                name: (profileData as any)?.name
            },
            profile: profileData,
            isNewUser: !user.createdAt || (Date.now() - new Date(user.createdAt).getTime() < 60000), // Created in last minute
            message: 'Authentication successful'
        });

    } catch (error: any) {
        console.error('Verify OTP Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- 2b. Login with Password ---
export const login = async (req: Request, res: Response) => {
    try {
        const { identifier, password, role } = req.body;

        console.log('🔐 Login attempt:', { identifier, passwordLength: password?.length });

        // Normalize phone number: if it's 10 digits, add +91
        let normalizedIdentifier = identifier;
        if (/^\d{10}$/.test(identifier)) {
            normalizedIdentifier = `+91${identifier}`;
            console.log('📱 Normalized phone:', normalizedIdentifier);
        }

        // Find user by email OR phone (check both formats)
        const user = await User.findOne({
            $or: [
                { email: identifier },
                { email: normalizedIdentifier },
                { phone: identifier },
                { phone: normalizedIdentifier }
            ]
        }).select('+password'); // CRITICAL: password has select:false in schema

        console.log('👤 User found:', user ? `Yes (${user.phone}, role: ${user.role})` : 'No');

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Verify password
        console.log('🔍 Debug:', {
            hasPassword: !!user.password,
            passwordLength: user.password?.length,
            inputPassword: password,
            inputPasswordLength: password.length
        });

        const isMatch = await bcrypt.compare(password, user.password || '');
        console.log('🔑 Password match:', isMatch);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // --- ROLE SWITCHING LOGIC (After Verification) ---
        // If a role is provided and it's different from current, update it
        if (role && user.role !== role) {
            console.log(`[Auth] User ${user.phone} switching role from ${user.role} to ${role} during password login`);
            user.role = role;
            await user.save();

            // Ensure profile exists for the new role
            if (role === 'RIDER') {
                const profileExists = await RiderProfile.findOne({ userId: user._id });
                if (!profileExists) {
                    await RiderProfile.create({
                        userId: user._id,
                        name: user.role === 'DRIVER' ? 'New Rider' : 'User',
                        joinedAt: new Date()
                    });
                }
            } else if (role === 'DRIVER') {
                const profileExists = await DriverProfile.findOne({ userId: user._id });
                if (!profileExists) {
                    await DriverProfile.create({
                        userId: user._id,
                        name: 'New Driver',
                        experienceYears: 0,
                        transmissionExpertise: 'BOTH',
                        rating: 5.0,
                        totalRatings: 0,
                        isOnline: false,
                        joinedAt: new Date()
                    });
                }
            }
        }

        // Get profile data
<<<<<<< HEAD
        let profileData: any = null;
        if (user.role === 'rider') {
=======
        let profileData = null;
        if (user.role === 'RIDER') {
>>>>>>> origin/main
            profileData = await RiderProfile.findOne({ userId: user._id });
        } else if (user.role === 'DRIVER') {
            profileData = await DriverProfile.findOne({ userId: user._id });
        }

        // Generate Token
        const token = authService.generateToken((user as any)._id.toString(), (user as any).role, (profileData as any)?.name || (user as any).name, (user as any).email);

        res.status(200).json({
            success: true,
            token,
            user: {
                id: (user as any)._id,
                phone: (user as any).phone,
                email: (user as any).email,
                role: (user as any).role,
                isVerified: (user as any).isVerified,
                status: (user as any).status,
                name: (profileData as any)?.name
            },
            profile: profileData,
            message: 'Login successful'
        });

    } catch (error: any) {
        console.error('Login Error:', error);
        res.status(500).json({ success: false, message: 'Login failed' });
    }
};

// --- 2c. Register New User (Direct) ---
export const register = async (req: Request, res: Response) => {
    try {
        const { fullName, email, phone, password, role, gender } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({
            $or: [{ phone }, { email }]
        });

        if (existingUser) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // Restrict Role (Security)
        if (role === 'ADMIN') {
            return res.status(403).json({ success: false, message: 'Cannot register as admin. Contact support.' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        const newUser = await User.create({
            name: fullName,
            phone,
            email,
            password: hashedPassword,
            role,
            isVerified: true, // Auto-verify for now or implementation specific
            status: 'ACTIVE'
        });

        // Create Profile
        let profile: any = null; // Explicit type ANY to solve TS issues for now
        if (role === 'RIDER') {
            profile = await RiderProfile.create({
                userId: newUser._id,
                name: fullName,
                // email: email, // Removed as it's not in RiderProfile schema
                preferences: {
                    language: 'en',
                    notificationEnabled: true
                },
                joinedAt: new Date()
            });
        } else if (role === 'DRIVER') {
            profile = await DriverProfile.create({
                userId: newUser._id,
                name: fullName,
                // gender: gender, // Removed as it's not in DriverProfile schema
                experienceYears: 0,
                rating: 5.0,
                totalRatings: 0,
                isOnline: false,
                joinedAt: new Date()
            });
        }

        // Generate Token
        const token = authService.generateToken(newUser._id.toString(), role, fullName, email);

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: newUser._id,
                phone: newUser.phone,
                email: newUser.email,
                role: newUser.role,
                isVerified: newUser.isVerified,
                status: newUser.status,
                name: profile?.name
            },
            profile
        });

    } catch (error: any) {
        console.error('Register Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- 3. Complete Signup Profile ---
export const completeSignup = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }

        const { fullName, email, gender, password } = req.body;

        // Update User
        const updateData: any = {};
        if (email) updateData.email = email;
        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        const user = await User.findByIdAndUpdate(userId, updateData, { new: true });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Update Profile
        let updatedProfile = null;
        if (user.role === 'RIDER') {
            updatedProfile = await RiderProfile.findOneAndUpdate(
                { userId },
                {
                    name: fullName,
                    preferences: {
                        language: 'en',
                        notificationEnabled: true
                    }
                },
                { upsert: true, new: true } // Return new doc
            );
        } else if (user.role === 'DRIVER') {
            updatedProfile = await DriverProfile.findOneAndUpdate(
                { userId },
                {
                    name: fullName
                },
                { upsert: true, new: true } // Return new doc
            );
        }

        res.status(200).json({
            success: true,
            message: 'Profile completed successfully',
            user: {
                id: user._id,
                phone: user.phone,
                email: user.email,
                role: user.role,
                name: updatedProfile?.name
            },
            profile: updatedProfile
        });

    } catch (error: any) {
        console.error('Complete Signup Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- 4. Update Profile (General) ---
export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }

        const updates = req.body;

        const user = await User.findByIdAndUpdate(userId, updates, { new: true }).select('-password');

        res.status(200).json({
            success: true,
            user,
            message: 'Profile updated successfully'
        });

    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- 5. Get Current User ---
export const getCurrentUser = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }

        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        let profile = null;
        if (user.role === 'RIDER') {
            profile = await RiderProfile.findOne({ userId }).populate({
                path: 'vehicles',
                populate: { path: 'documents' }
            }).populate('savedLocations');
        } else if (user.role === 'DRIVER') {
            profile = await DriverProfile.findOne({ userId }).populate('documents');
        }

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                phone: user.phone,
                email: user.email,
                role: user.role,
                isVerified: user.isVerified,
                status: user.status,
                name: profile?.name || user.name,
                profileImage: profile?.profileImage
            },
            profile
        });

    } catch (error: any) {
        console.error('Get Current User Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};
