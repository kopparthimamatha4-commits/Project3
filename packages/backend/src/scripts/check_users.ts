
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../models/User';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/DDriveDatabase';

async function checkUsers() {
    try {
        console.log('🔌 Connecting to MongoDB...', MONGODB_URI);
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected\n');

        const users = await User.find({}, 'email phone role isVerified status');
        console.log('--- ALL USERS ---');
        console.table(users.map(u => ({
            id: u._id,
            email: u.email,
            phone: u.phone,
            role: u.role,
            verified: u.isVerified
        })));
        console.log('-----------------');

        const admin = await User.findOne({ email: 'admin@ddrive.com' });
        if (admin) {
            console.log('Found Admin:', admin);
        } else {
            console.log('❌ Admin user admin@ddrive.com NOT FOUND');
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Failed:', error);
        process.exit(1);
    }
}

checkUsers();
