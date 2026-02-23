import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';
import Transaction from '../models/Transaction';
import Document from '../models/Document';
import Notification from '../models/Notification';
import Location from '../models/Location';

const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/DDriveDatabase';

async function seedDatabase() {
    try {
        console.log('🚀 Starting database seeding...\n');
        console.log(`📡 Connecting to: ${MONGODB_URI}\n`);

        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await User.deleteMany({});
        await RiderProfile.deleteMany({});
        await DriverProfile.deleteMany({});
        await Vehicle.deleteMany({});
        await Booking.deleteMany({});
        await Transaction.deleteMany({});
        await Document.deleteMany({});
        await Notification.deleteMany({});
        await Location.deleteMany({});
        console.log('✅ Database cleared\n');

        // Create users
        console.log('👥 Creating users...');
        const hashedPassword = await bcrypt.hash('password123', 10);

        const rider1 = await User.create({
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@example.com',
            phone: '+919876543210',
            password: hashedPassword,
            role: 'RIDER',
            isVerified: true,
            status: 'ACTIVE',
            currentLocation: {
                type: 'Point',
                coordinates: [78.4867, 17.3850]
            }
        });

        const rider2 = await User.create({
            name: 'Priya Sharma',
            email: 'priya.sharma@example.com',
            phone: '+919876543211',
            password: hashedPassword,
            role: 'RIDER',
            isVerified: true,
            status: 'ACTIVE',
            currentLocation: {
                type: 'Point',
                coordinates: [77.5946, 12.9716]
            }
        });

        const driver1 = await User.create({
            name: 'Vikram Singh',
            email: 'vikram.singh@example.com',
            phone: '+919876543212',
            password: hashedPassword,
            role: 'DRIVER',
            isVerified: true,
            isOnline: true,
            status: 'ACTIVE',
            currentLocation: {
                type: 'Point',
                coordinates: [78.4867, 17.3850]
            }
        });

        const driver2 = await User.create({
            name: 'Amit Patel',
            email: 'amit.patel@example.com',
            phone: '+919876543213',
            password: hashedPassword,
            role: 'DRIVER',
            isVerified: true,
            isOnline: false,
            status: 'ACTIVE',
            currentLocation: {
                type: 'Point',
                coordinates: [77.5946, 12.9716]
            }
        });

        const admin = await User.create({
            name: 'System Admin',
            email: 'admin@ddrive.com',
            phone: '+910000000000',
            password: hashedPassword,
            role: 'ADMIN',
            isVerified: true,
            status: 'ACTIVE'
        });

        console.log('✅ Created 5 users\n');

        // Create locations
        console.log('📍 Creating saved locations...');
        const rider1Home = await Location.create({
            userId: rider1._id,
            name: 'Home',
            type: 'home',
            address: 'Banjara Hills, Hyderabad, Telangana 500034',
            coordinates: { lat: 17.4065, lng: 78.4691 }
        });

        const rider1Office = await Location.create({
            userId: rider1._id,
            name: 'Office',
            type: 'work',
            address: 'Hitech City, Hyderabad, Telangana 500081',
            coordinates: { lat: 17.4435, lng: 78.3772 }
        });

        const rider2Home = await Location.create({
            userId: rider2._id,
            name: 'Home',
            type: 'home',
            address: 'Koramangala, Bangalore, Karnataka 560034',
            coordinates: { lat: 12.9352, lng: 77.6245 }
        });

        console.log('✅ Created 3 locations\n');

        // Create rider profiles
        console.log('🚗 Creating rider profiles...');
        await RiderProfile.create({
            userId: rider1._id,
            name: 'Rajesh Kumar',
            profileImage: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            emergencyContact: {
                name: 'Sunita Kumar',
                phone: '+919876543220',
                relationship: 'Wife'
            },
            savedLocations: [rider1Home._id, rider1Office._id],
            preferences: {
                language: 'en',
                notificationEnabled: true
            }
        });

        await RiderProfile.create({
            userId: rider2._id,
            name: 'Priya Sharma',
            profileImage: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            emergencyContact: {
                name: 'Rahul Sharma',
                phone: '+919876543221',
                relationship: 'Husband'
            },
            savedLocations: [rider2Home._id],
            preferences: {
                language: 'en',
                notificationEnabled: true
            }
        });

        console.log('✅ Created 2 rider profiles\n');

        // Create vehicles
        console.log('🚙 Creating vehicles...');
        const vehicle1 = await Vehicle.create({
            driverId: driver1._id,
            riderId: driver1._id,
            vehicleNumber: 'TS09AB1234',
            vehicleType: 'CAR',
            vehicleModel: 'Honda City',
            color: 'White',
            year: 2022,
            transmission: 'automatic',
            category: 'sedan',
            rcStatus: 'VERIFIED'
        });

        const vehicle2 = await Vehicle.create({
            driverId: driver2._id,
            riderId: driver2._id,
            vehicleNumber: 'KA01CD5678',
            vehicleType: 'SUV',
            vehicleModel: 'Mahindra XUV700',
            color: 'Silver',
            year: 2023,
            transmission: 'automatic',
            category: 'suv',
            rcStatus: 'VERIFIED'
        });

        console.log('✅ Created 2 vehicles\n');

        // Create driver profiles
        console.log('👨‍✈️ Creating driver profiles...');
        await DriverProfile.create({
            userId: driver1._id,
            name: 'Vikram Singh',
            profileImage: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            experienceYears: 5,
            transmissionExpertise: 'both',
            rating: 4.8,
            totalRatings: 100,
            isOnline: true,
            onboardingStatus: 'VERIFIED'
        });

        await DriverProfile.create({
            userId: driver2._id,
            name: 'Amit Patel',
            profileImage: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            experienceYears: 8,
            transmissionExpertise: 'automatic',
            rating: 4.9,
            totalRatings: 150,
            isOnline: false,
            onboardingStatus: 'VERIFIED'
        });

        console.log('✅ Created 2 driver profiles\n');

        // Create documents
        console.log('📄 Creating documents...');
        await Document.create({
            ownerId: driver1._id,
            ownerType: 'DRIVER',
            type: 'license',
            url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            status: 'VERIFIED'
        });

        await Document.create({
            ownerId: driver2._id,
            ownerType: 'DRIVER',
            type: 'license',
            url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            status: 'VERIFIED'
        });

        console.log('✅ Created 2 documents\n');

        // Create bookings
        console.log('📦 Creating bookings...');
        const bookings = [];
        for (let i = 0; i < 20; i++) {
            const isRider1 = i < 10;
            const riderId = isRider1 ? rider1._id : rider2._id;
            const driverId = i % 2 === 0 ? driver1._id : driver2._id;
            const vehicleId = i % 2 === 0 ? vehicle1._id : vehicle2._id;

            const daysAgo = Math.floor(i / 2);
            const createdAt = new Date();
            createdAt.setDate(createdAt.getDate() - daysAgo);

            const status = i % 5 === 4 ? 'CANCELLED' : 'COMPLETED';
            const baseFare = 100 + Math.random() * 400;
            const distance = 5 + Math.random() * 20;
            const duration = Math.floor(distance * 3);

            const booking = await Booking.create({
                tripId: `TRIP-${String(i + 1).padStart(4, '0')}`,
                riderId,
                driverId,
                vehicleId,
                startLocation: {
                    address: isRider1 ? 'Banjara Hills, Hyderabad' : 'Koramangala, Bangalore',
                    coordinates: isRider1 ? [78.4691, 17.4065] : [77.6245, 12.9352]
                },
                endLocation: {
                    address: isRider1 ? 'Hitech City, Hyderabad' : 'Whitefield, Bangalore',
                    coordinates: isRider1 ? [78.3772, 17.4435] : [77.7499, 12.9698]
                },
                distance: parseFloat(distance.toFixed(1)),
                duration: duration,
                fare: Math.round(baseFare),
                status,
                paymentMethod: i % 3 === 0 ? 'cash' : i % 3 === 1 ? 'online' : 'wallet',
                paymentStatus: status === 'COMPLETED' ? 'paid' : 'PENDING',
                rating: status === 'COMPLETED' ? Math.floor(4 + Math.random() * 2) : undefined,
                startTime: createdAt,
                endTime: status === 'COMPLETED' ? new Date(createdAt.getTime() + duration * 60000) : undefined
            });

            bookings.push(booking);
        }

        console.log('✅ Created 20 bookings\n');

        // Create transactions
        console.log('💰 Creating transactions...');
        let transactionCount = 0;
        for (const booking of bookings) {
            if (booking.status === 'COMPLETED') {
                await Transaction.create({
                    userId: booking.riderId,
                    tripId: booking._id,
                    type: 'debit',
                    amount: booking.fare,
                    title: 'Trip Payment',
                    description: `Payment for trip ${booking.tripId}`,
                    method: booking.paymentMethod,
                    status: 'COMPLETED',
                    createdAt: booking.endTime || booking.startTime
                });

                const driverEarning = booking.fare * 0.8;
                await Transaction.create({
                    userId: booking.driverId,
                    tripId: booking._id,
                    type: 'credit',
                    amount: driverEarning,
                    title: 'Trip Earning',
                    description: `Earning from trip ${booking.tripId}`,
                    method: booking.paymentMethod,
                    status: 'COMPLETED',
                    createdAt: booking.endTime || booking.startTime
                });

                transactionCount += 2;
            }
        }

        console.log(`✅ Created ${transactionCount} transactions\n`);

        // Create notifications
        console.log('🔔 Creating notifications...');
        const messages = [
            { title: 'Trip Completed', message: 'Your trip has been completed successfully', type: 'trip' },
            { title: 'New Promo Available', message: 'Get 20% off on your next ride', type: 'promo' },
            { title: 'Payment Successful', message: 'Your payment was successful', type: 'payment' },
            { title: 'Welcome to D-Drive', message: 'Thank you for joining D-Drive!', type: 'system' },
        ];

        let notificationCount = 0;
        for (const user of [rider1, rider2, driver1, driver2]) {
            for (let i = 0; i < 5; i++) {
                const msg = messages[i % messages.length];
                await Notification.create({
                    userId: user._id,
                    title: msg.title,
                    message: msg.message,
                    type: msg.type === 'promo' ? 'promotion' : 'info',
                    isRead: i < 2
                });
                notificationCount++;
            }
        }

        console.log(`✅ Created ${notificationCount} notifications\n`);

        console.log('\n🎉 Database seeding completed successfully!\n');
        console.log('📊 Summary:');
        console.log('  - 5 Users (2 riders, 2 drivers, 1 admin)');
        console.log('  - 2 Rider Profiles');
        console.log('  - 2 Driver Profiles');
        console.log('  - 3 Saved Locations');
        console.log('  - 2 Vehicles');
        console.log('  - 2 Documents');
        console.log('  - 20 Bookings');
        console.log(`  - ${transactionCount} Transactions`);
        console.log(`  - ${notificationCount} Notifications\n`);

        console.log('🔐 Login Credentials:');
        console.log('  Rider 1: rajesh.kumar@example.com / password123');
        console.log('  Rider 2: priya.sharma@example.com / password123');
        console.log('  Driver 1: vikram.singh@example.com / password123');
        console.log('  Driver 2: amit.patel@example.com / password123');
        console.log('  Admin: admin@ddrive.com / password123\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
