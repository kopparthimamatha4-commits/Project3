
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/DDriveDatabase';

async function createAdmin() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected\n');

        const email = 'admin@ddrive.com';
        const password = 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        // Check if exists
        const existing = await User.findOne({ email });
        if (existing) {
            console.log('⚠️ Admin user already exists:', email);
            existing.password = hashedPassword; // Update password just in case
            existing.role = 'ADMIN';
            await existing.save();
            console.log('✅ Updated existing admin password to:', password);
        } else {
            await User.create({
                name: 'System Admin',
                email,
                phone: '+910000000000',
                password: hashedPassword,
                role: 'ADMIN',
                isVerified: true,
                status: 'ACTIVE'
            });
            console.log('✅ Created new admin user:', email);
        }

        // Also create the one the user Tried, just to be helpful, or maybe not. 
        // Better to stick to standard and tell the user.

        console.log('\n🔐 Admin Credentials:');
        console.log('Email:', email);
        console.log('Password:', password);

        process.exit(0);
    } catch (error) {
        console.error('❌ Failed:', error);
        process.exit(1);
    }
}

createAdmin();
