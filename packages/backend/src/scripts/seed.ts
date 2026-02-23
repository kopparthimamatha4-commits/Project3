import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {
    User,
    RiderProfile,
    DriverProfile,
    Vehicle,
    Booking,
    Transaction,
    Document,
    Notification,
    Location,
    Promo,
    Earning
} from '../models';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/DDriveDatabase';

async function seedDatabase() {
    try {
        console.log('🚀 Starting comprehensive database seeding...\n');
        console.log(`📡 Connecting to: ${MONGODB_URI}\n`);

        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Promise.all([
            User.deleteMany({}),
            RiderProfile.deleteMany({}),
            DriverProfile.deleteMany({}),
            Vehicle.deleteMany({}),
            Booking.deleteMany({}),
            Transaction.deleteMany({}),
            Document.deleteMany({}),
            Notification.deleteMany({}),
            Location.deleteMany({}),
            Promo.deleteMany({}),
            Earning.deleteMany({})
        ]);
        console.log('✅ Database cleared\n');

        // Create users
        console.log('👥 Creating users...');
        const hashedPassword = await bcrypt.hash('password123', 10);

        const rider1 = await User.create({
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@example.com',
            phone: '+919876543210',
            passwordHash: hashedPassword,
            role: 'RIDER',
            isVerified: true,
            status: 'ACTIVE',
            currentLocation: { type: 'Point', coordinates: [78.4867, 17.3850] }
        });

        const rider2 = await User.create({
            name: 'Priya Sharma',
            email: 'priya.sharma@example.com',
            phone: '+919876543211',
            passwordHash: hashedPassword,
            role: 'RIDER',
            isVerified: true,
            status: 'ACTIVE',
            currentLocation: { type: 'Point', coordinates: [77.5946, 12.9716] }
        });

        const driver1 = await User.create({
            name: 'Vikram Singh',
            email: 'vikram.singh@example.com',
            phone: '+919876543212',
            passwordHash: hashedPassword,
            role: 'DRIVER',
            isVerified: true,
            isOnline: true,
            status: 'ACTIVE',
            currentLocation: { type: 'Point', coordinates: [78.4867, 17.3850] }
        });

        const driver2 = await User.create({
            name: 'Amit Patel',
            email: 'amit.patel@example.com',
            phone: '+919876543213',
            passwordHash: hashedPassword,
            role: 'DRIVER',
            isVerified: true,
            isOnline: false,
            status: 'ACTIVE',
            currentLocation: { type: 'Point', coordinates: [77.5946, 12.9716] }
        });

        const admin = await User.create({
            name: 'System Admin',
            email: 'admin@ddrive.com',
            phone: '+910000000000',
            passwordHash: hashedPassword,
            role: 'ADMIN',
            isVerified: true,
            status: 'ACTIVE'
        });

        console.log('✅ Created 5 users (2 riders, 2 drivers, 1 admin)\n');

        // Create promos
        console.log('🎟️  Creating promos...');
        await Promo.create([
            {
                code: 'WELCOME50',
                description: '50% off on your first ride',
                discountType: 'PERCENTAGE',
                discountValue: 50,
                maxDiscount: 100,
                validFrom: new Date(),
                validTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                usageLimit: 1000,
                isActive: true
            },
            {
                code: 'FLAT100',
                description: 'Flat Rs. 100 off on outstation rides',
                discountType: 'FIXED',
                discountValue: 100,
                minAmount: 500,
                validFrom: new Date(),
                validTo: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
                usageLimit: 500,
                isActive: true
            }
        ]);
        console.log('✅ Created 2 promotional codes\n');

        // Create rider profiles
        console.log('👤 Creating rider profiles...');
        await RiderProfile.create({
            userId: rider1._id,
            name: rider1.name,
            emergencyContact: {
                name: 'Sunita Kumar',
                phone: '+919876543220',
                relationship: 'Wife'
            },
            preferences: {
                language: 'English',
                notificationEnabled: true
            }
        });

        await RiderProfile.create({
            userId: rider2._id,
            name: rider2.name,
            emergencyContact: {
                name: 'Suresh Sharma',
                phone: '+919876543221',
                relationship: 'Father'
            },
            preferences: {
                language: 'Hindi',
                notificationEnabled: true
            }
        });
        console.log('✅ Created 2 rider profiles\n');

        // Create driver profiles
        console.log('🚖 Creating driver profiles...');
        await DriverProfile.create({
            userId: driver1._id,
            name: driver1.name,
            rating: 4.8,
            totalRatings: 1,
            experienceYears: 5,
            isOnline: true,
            onboardingStatus: 'VERIFIED',
            preferences: {
                language: 'English',
                notifications: true,
                theme: 'dark'
            }
        });

        await DriverProfile.create({
            userId: driver2._id,
            name: driver2.name,
            rating: 4.6,
            totalRatings: 1,
            experienceYears: 3,
            isOnline: false,
            onboardingStatus: 'VERIFIED',
            preferences: {
                language: 'English',
                notifications: true,
                theme: 'light'
            }
        });
        console.log('✅ Created 2 driver profiles\n');

        // Create vehicles
        console.log('🚗 Creating vehicles...');
        const vehicle1 = await Vehicle.create({
            driverId: rider1._id,
            riderId: rider1._id,
            vehicleNumber: 'TS-09-AB-1234',
            vehicleType: 'CAR',
            vehicleModel: 'Honda City',
            color: 'White',
            year: 2022,
            transmission: 'automatic',
            category: 'sedan',
            rcStatus: 'VERIFIED'
        });

        const vehicle2 = await Vehicle.create({
            driverId: rider2._id,
            riderId: rider2._id,
            vehicleNumber: 'KA-01-XY-5678',
            vehicleType: 'SUV',
            vehicleModel: 'Mahindra XUV700',
            color: 'Silver',
            year: 2023,
            transmission: 'automatic',
            category: 'suv',
            rcStatus: 'VERIFIED'
        });
        console.log('✅ Created 2 vehicles\n');

        // Create documents
        console.log('📄 Creating documents...');
        await Document.create([
            { driverId: driver1._id, ownerType: 'DRIVER', ownerId: driver1._id, type: 'DRIVING_LICENSE', fileUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', status: 'VERIFIED', metadata: new Map([['documentNumber', 'DL12345']]) },
            { driverId: driver2._id, ownerType: 'DRIVER', ownerId: driver2._id, type: 'DRIVING_LICENSE', fileUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', status: 'VERIFIED', metadata: new Map([['documentNumber', 'DL67890']]) },
            { driverId: driver1._id, ownerType: 'VEHICLE', ownerId: vehicle1._id, type: 'VEHICLE_RC', fileUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', status: 'VERIFIED' },
            { driverId: driver2._id, ownerType: 'VEHICLE', ownerId: vehicle2._id, type: 'VEHICLE_RC', fileUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', status: 'VERIFIED' }
        ]);
        console.log('✅ Created 4 documents\n');

        // Create bookings & earnings
        console.log('📦 Creating bookings & earnings...');
        const bookings = [];
        for (let i = 0; i < 30; i++) {
            const isRider1 = i % 2 === 0;
            const riderId = isRider1 ? rider1._id : rider2._id;
            const driverId = i % 2 === 0 ? driver1._id : driver2._id;
            const vehicleId = i % 2 === 0 ? vehicle1._id : vehicle2._id;

            // Distribute bookings over the last 10 days
            const daysAgo = Math.floor(i / 3);
            const date = new Date();
            date.setDate(date.getDate() - daysAgo);
            date.setHours(10 + (i % 8), 0, 0, 0);

            const status = i % 10 === 0 ? 'CANCELLED' : 'COMPLETED';
            const fare = Math.round(150 + Math.random() * 500);

            const booking = await Booking.create({
                tripId: `TRIP-${String(i + 1).padStart(4, '0')}`,
                riderId,
                driverId,
                vehicleId,
                startLocation: { address: 'Location A', coordinates: [78.4, 17.4] },
                endLocation: { address: 'Location B', coordinates: [78.5, 17.5] },
                distance: 10.5,
                duration: 30,
                fare,
                status,
                paymentMethod: 'ONLINE',
                paymentStatus: status === 'COMPLETED' ? 'PAID' : 'PENDING',
                startTime: date,
                endTime: status === 'COMPLETED' ? new Date(date.getTime() + 30 * 60000) : undefined
            });

            if (status === 'COMPLETED') {
                // Create earning for driver
                await Earning.create({
                    driverId,
                    bookingId: booking._id,
                    amount: Math.round(fare * 0.8), // 80% to driver
                    type: 'TRIP',
                    status: 'PROCESSED',
                    date
                });

                // Create transaction for rider
                await Transaction.create({
                    userId: riderId,
                    tripId: booking._id,
                    amount: fare,
                    type: 'DEBIT',
                    title: 'Trip Payment',
                    description: `Payment for ${booking.tripId}`,
                    method: 'ONLINE',
                    status: 'SUCCESS',
                    createdAt: date
                });
            }
            bookings.push(booking);
        }
        console.log('✅ Created 30 bookings and associated earnings/transactions\n');

        console.log('✨ Database seeding completed successfully!\n');
    } catch (error) {
        console.error('❌ Seeding error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Disconnected from MongoDB');
    }
}

seedDatabase();
