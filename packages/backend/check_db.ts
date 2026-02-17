import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from './src/models/User';

dotenv.config({ path: path.join(__dirname, '.env') });

const checkDb = async () => {
    try {
        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        console.log('Connecting to:', uri?.split('@')[1]); // Log host only for safety
        await mongoose.connect(uri!);
        const count = await User.countDocuments();
        console.log('User count:', count);
        const users = await User.find({}, { phone: 1, email: 1, role: 1 });
        console.log('Users:', JSON.stringify(users, null, 2));
        process.exit(0);
    } catch (e: any) {
        console.error('Error:', e.message);
        process.exit(1);
    }
};

checkDb();
