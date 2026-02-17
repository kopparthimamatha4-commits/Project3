import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import User from './src/models/User';

dotenv.config({ path: path.join(__dirname, '.env') });

const testSearch = async () => {
    try {
        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        await mongoose.connect(uri!);

        const identifier = '9988776655';
        let normalizedIdentifier = identifier;
        if (/^\d{10}$/.test(identifier)) {
            normalizedIdentifier = `+91${identifier}`;
        }

        console.log('Testing search for:', normalizedIdentifier);

        const user = await User.findOne({
            $or: [
                { email: identifier },
                { email: normalizedIdentifier },
                { phone: identifier },
                { phone: normalizedIdentifier }
            ]
        });

        console.log('User found:', user ? 'YES' : 'NO');
        if (user) {
            console.log('User Details:', {
                phone: user.phone,
                email: user.email,
                role: user.role
            });
        }

        process.exit(0);
    } catch (e: any) {
        console.error('Error:', e.message);
        process.exit(1);
    }
};

testSearch();
