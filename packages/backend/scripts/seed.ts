
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User';
import Trip from '../src/models/Trip';
import Transaction from '../src/models/Transaction';
import OTP from '../src/models/OTP';

import path from 'path';
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedData = async () => {
    try {
        console.log('🌱 Starting Seed...');
        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        if (!uri) {
            throw new Error('❌ MONGODB_URI or MONGO_URI is not defined in .env');
        }
        console.log(`🔌 Attempting to connect to: ${uri.substring(0, 15)}...`);

        await mongoose.connect(uri);

        await User.deleteMany({});
        await Trip.deleteMany({});
        await Transaction.deleteMany({});
        await OTP.deleteMany({});

        // --- 1. Admin ---
        await User.create({
            name: 'Super Admin',
            email: 'admin@ddrive.com',
            phone: '+919999999999',
            role: 'admin',
            status: 'active',
            isVerified: true
        });

        // --- 2. Rider ---
        const rider = await User.create({
            name: 'Rahul Kumar',
            email: 'rahul@test.com',
            phone: '+919876543210',
            role: 'rider',
            status: 'active',
            isVerified: true,
            rating: 4.8,
            totalRides: 15,
            savedPlaces: [
                { name: 'Home', address: 'Madhapur, Hyderabad', type: 'home', location: { lat: 17.448, lng: 78.384 } }
            ]
        });

        // --- 3. Drivers ---
        const driver = await User.create({
            name: 'Suresh Reddy',
            phone: '+918888888888',
            role: 'driver',
            status: 'active',
            isVerified: true,
            rating: 4.9,
            driverProfile: {
                isOnline: true,
                currentLocation: { type: 'Point', coordinates: [78.3846, 17.4483] }, // Hitech City
                vehicle: {
                    make: 'Maruti',
                    model: 'Dzire',
                    plate: 'TS07EK1234',
                    color: 'White',
                    type: '4w',
                    category: 'sedan'
                },
                walletBalance: 1500,
                totalEarnings: 25000,
                documents: [
                    { type: 'license', frontImage: 'https://res.cloudinary.com/demo/image/upload/v1/doc1.jpg', status: 'verified' }
                ]
            }
        });

        console.log('✅ Seed Successful');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
};

seedData();
