
import mongoose from 'mongoose';
import User from '../src/models/User';
import RiderProfile from '../src/models/RiderProfile';
import DriverProfile from '../src/models/DriverProfile';
import Vehicle from '../src/models/Vehicle';
import dotenv from 'dotenv';
import path from 'path';
import bcrypt from 'bcryptjs';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/deepvibe_ddrive';

const MOCK_PROFILE_PICS = {
    rider1: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&fit=crop',
    rider2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&fit=crop',
    driver1: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&fit=crop',
    driver2: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=256&h=256&fit=crop'
};

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const hashedPassword = await bcrypt.hash('password123', 10);

        // 1. Setup Rider 1
        let rider1 = await User.findOne({ phone: '+919000000001' });
        if (!rider1) {
            rider1 = await User.create({
                phone: '+919000000001',
                name: 'John Doe',
                email: 'john.doe@example.com',
                password: hashedPassword,
                role: 'rider',
                isVerified: true,
                status: 'active'
            });
        }
        await RiderProfile.findOneAndUpdate(
            { userId: rider1._id },
            {
                name: 'John Doe',
                profileImage: MOCK_PROFILE_PICS.rider1
            },
            { upsert: true, new: true }
        );

        // Add 2 vehicles for Rider 1
        await Vehicle.deleteMany({ riderId: rider1._id });
        const r1v1 = await Vehicle.create({
            riderId: rider1._id,
            make: 'Honda',
            vehicleModel: 'City',
            plateNumber: 'TS09AB1234',
            color: 'White',
            transmission: 'automatic',
            fuelType: 'petrol',
            category: 'sedan',
            isVerified: true,
            isDefault: true
        });
        const r1v2 = await Vehicle.create({
            riderId: rider1._id,
            make: 'Maruti',
            vehicleModel: 'Swift',
            plateNumber: 'TS09AB5678',
            color: 'Red',
            transmission: 'manual',
            fuelType: 'petrol',
            category: 'hatchback',
            isVerified: true,
            isDefault: false
        });
        await RiderProfile.findOneAndUpdate(
            { userId: rider1._id },
            { $set: { vehicles: [r1v1._id, r1v2._id] } }
        );

        // 2. Setup Rider 2
        let rider2 = await User.findOne({ phone: '+919000000002' });
        if (!rider2) {
            rider2 = await User.create({
                phone: '+919000000002',
                name: 'Jane Smith',
                email: 'jane.smith@example.com',
                password: hashedPassword,
                role: 'rider',
                isVerified: true,
                status: 'active'
            });
        }
        await RiderProfile.findOneAndUpdate(
            { userId: rider2._id },
            {
                name: 'Jane Smith',
                profileImage: MOCK_PROFILE_PICS.rider2
            },
            { upsert: true, new: true }
        );

        // Add 2 vehicles for Rider 2
        await Vehicle.deleteMany({ riderId: rider2._id });
        const r2v1 = await Vehicle.create({
            riderId: rider2._id,
            make: 'Hyundai',
            vehicleModel: 'Verna',
            plateNumber: 'TS08CD9999',
            color: 'Sleek Silver',
            transmission: 'automatic',
            fuelType: 'diesel',
            category: 'sedan',
            isVerified: true,
            isDefault: true
        });
        const r2v2 = await Vehicle.create({
            riderId: rider2._id,
            make: 'Tata',
            vehicleModel: 'Nexon',
            plateNumber: 'TS08EF0001',
            color: 'Electric Blue',
            transmission: 'automatic',
            fuelType: 'electric',
            category: 'suv',
            isVerified: true,
            isDefault: false
        });
        await RiderProfile.findOneAndUpdate(
            { userId: rider2._id },
            { $set: { vehicles: [r2v1._id, r2v2._id] } }
        );

        // 3. Setup Driver 1
        let driver1 = await User.findOne({ phone: '+919000000003' });
        if (!driver1) {
            driver1 = await User.create({
                phone: '+919000000003',
                name: 'Rahul Kumar',
                email: 'rahul.kumar@example.com',
                password: hashedPassword,
                role: 'driver',
                isVerified: true,
                status: 'active'
            });
        }
        await DriverProfile.findOneAndUpdate(
            { userId: driver1._id },
            {
                name: 'Rahul Kumar',
                profileImage: MOCK_PROFILE_PICS.driver1,
                rating: 4.8,
                totalRatings: 120,
                experienceYears: 5
            },
            { upsert: true, new: true }
        );

        // 4. Setup Driver 2
        let driver2 = await User.findOne({ phone: '+919000000004' });
        if (!driver2) {
            driver2 = await User.create({
                phone: '+919000000004',
                name: 'Priya Sharma',
                email: 'priya.sharma@example.com',
                password: hashedPassword,
                role: 'driver',
                isVerified: true,
                status: 'active'
            });
        }
        await DriverProfile.findOneAndUpdate(
            { userId: driver2._id },
            {
                name: 'Priya Sharma',
                profileImage: MOCK_PROFILE_PICS.driver2,
                rating: 4.9,
                totalRatings: 85,
                experienceYears: 3
            },
            { upsert: true, new: true }
        );

        console.log('Seed completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Seed failed:', error);
        process.exit(1);
    }
}

seed();
