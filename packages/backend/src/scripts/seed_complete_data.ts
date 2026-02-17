import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Import all models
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

// Cloudinary URLs for dummy images (replace with your actual Cloudinary URLs)
const CLOUDINARY_IMAGES = {
    riders: {
        male1: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/riders/male_rider_1.jpg',
        female1: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/riders/female_rider_1.jpg',
    },
    drivers: {
        male1: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/drivers/male_driver_1.jpg',
        male2: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/drivers/male_driver_2.jpg',
    },
    vehicles: {
        sedan1: [
            'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/vehicles/sedan_front.jpg',
            'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/vehicles/sedan_side.jpg',
        ],
        suv1: [
            'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/vehicles/suv_front.jpg',
            'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/vehicles/suv_side.jpg',
        ],
    },
    documents: {
        license: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/documents/license_sample.jpg',
        rc: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/documents/rc_sample.jpg',
        insurance: 'https://res.cloudinary.com/ddtb2mcuv/image/upload/v1/documents/insurance_sample.jpg',
    }
};

async function clearDatabase() {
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
}

async function seedUsers() {
    console.log('👥 Creating users...');
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create 2 Riders
    const rider1 = await User.create({
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@example.com',
        phone: '+919876543210',
        password: hashedPassword,
        role: 'rider',
        isVerified: true,
        status: 'active',
        currentLocation: {
            type: 'Point',
            coordinates: [78.4867, 17.3850] // Hyderabad
        }
    });

    const rider2 = await User.create({
        name: 'Priya Sharma',
        email: 'priya.sharma@example.com',
        phone: '+919876543211',
        password: hashedPassword,
        role: 'rider',
        isVerified: true,
        status: 'active',
        currentLocation: {
            type: 'Point',
            coordinates: [77.5946, 12.9716] // Bangalore
        }
    });

    // Create 2 Drivers
    const driver1 = await User.create({
        name: 'Vikram Singh',
        email: 'vikram.singh@example.com',
        phone: '+919876543212',
        password: hashedPassword,
        role: 'driver',
        isVerified: true,
        isOnline: true,
        status: 'active',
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
        role: 'driver',
        isVerified: true,
        isOnline: false,
        status: 'active',
        currentLocation: {
            type: 'Point',
            coordinates: [77.5946, 12.9716]
        }
    });

    // Create Admin
    const admin = await User.create({
        name: 'System Admin',
        email: 'admin@ddrive.com',
        phone: '+910000000000',
        password: hashedPassword,
        role: 'admin',
        isVerified: true,
        status: 'active'
    });

    console.log('✅ Created 5 users (2 riders, 2 drivers, 1 admin)\n');
    return { rider1, rider2, driver1, driver2, admin };
}

async function seedLocations(users: any) {
    console.log('📍 Creating saved locations...');

    // Rider 1 locations
    const rider1Home = await Location.create({
        userId: users.rider1._id,
        label: 'home',
        address: 'Banjara Hills, Hyderabad, Telangana 500034',
        coordinates: { lat: 17.4065, lng: 78.4691 }
    });

    const rider1Office = await Location.create({
        userId: users.rider1._id,
        label: 'office',
        address: 'Hitech City, Hyderabad, Telangana 500081',
        coordinates: { lat: 17.4435, lng: 78.3772 }
    });

    const rider1Other = await Location.create({
        userId: users.rider1._id,
        label: 'other',
        customLabel: 'Gym',
        address: 'Jubilee Hills, Hyderabad, Telangana 500033',
        coordinates: { lat: 17.4239, lng: 78.4738 }
    });

    // Rider 2 locations
    const rider2Home = await Location.create({
        userId: users.rider2._id,
        label: 'home',
        address: 'Koramangala, Bangalore, Karnataka 560034',
        coordinates: { lat: 12.9352, lng: 77.6245 }
    });

    const rider2Office = await Location.create({
        userId: users.rider2._id,
        label: 'office',
        address: 'Whitefield, Bangalore, Karnataka 560066',
        coordinates: { lat: 12.9698, lng: 77.7499 }
    });

    console.log('✅ Created 5 saved locations\n');
    return {
        rider1: [rider1Home, rider1Office, rider1Other],
        rider2: [rider2Home, rider2Office]
    };
}

async function seedRiderProfiles(users: any, locations: any) {
    console.log('🚗 Creating rider profiles...');

    const riderProfile1 = await RiderProfile.create({
        userId: users.rider1._id,
        name: 'Rajesh Kumar',
        profileImage: CLOUDINARY_IMAGES.riders.male1,
        emergencyContact: {
            name: 'Sunita Kumar',
            phone: '+919876543220',
            relationship: 'Wife'
        },
        savedLocations: locations.rider1.map((loc: any) => loc._id),
        preferences: {
            language: 'en',
            notificationEnabled: true
        }
    });

    const riderProfile2 = await RiderProfile.create({
        userId: users.rider2._id,
        name: 'Priya Sharma',
        profileImage: CLOUDINARY_IMAGES.riders.female1,
        emergencyContact: {
            name: 'Rahul Sharma',
            phone: '+919876543221',
            relationship: 'Husband'
        },
        savedLocations: locations.rider2.map((loc: any) => loc._id),
        preferences: {
            language: 'en',
            notificationEnabled: true
        }
    });

    console.log('✅ Created 2 rider profiles\n');
    return { riderProfile1, riderProfile2 };
}

async function seedVehicles(users: any) {
    console.log('🚙 Creating vehicles...');

    const vehicle1 = await Vehicle.create({
        driverId: users.driver1._id,
        vehicleModel: 'Honda City',
        brand: 'Honda',
        year: 2022,
        color: 'Silver',
        plateNumber: 'TS09AB1234',
        vehicleType: 'sedan',
        seatingCapacity: 4,
        transmission: 'automatic',
        fuelType: 'petrol',
        photos: CLOUDINARY_IMAGES.vehicles.sedan1,
        status: 'active'
    });

    const vehicle2 = await Vehicle.create({
        driverId: users.driver2._id,
        vehicleModel: 'Mahindra XUV700',
        brand: 'Mahindra',
        year: 2023,
        color: 'Black',
        plateNumber: 'KA01CD5678',
        vehicleType: 'suv',
        seatingCapacity: 7,
        transmission: 'automatic',
        fuelType: 'diesel',
        photos: CLOUDINARY_IMAGES.vehicles.suv1,
        status: 'active'
    });

    console.log('✅ Created 2 vehicles\n');
    return { vehicle1, vehicle2 };
}

async function seedDriverProfiles(users: any, vehicles: any) {
    console.log('👨‍✈️ Creating driver profiles...');

    const driverProfile1 = await DriverProfile.create({
        userId: users.driver1._id,
        name: 'Vikram Singh',
        profileImage: CLOUDINARY_IMAGES.drivers.male1,
        licenseNumber: 'DL1234567890',
        licenseExpiry: new Date('2027-12-31'),
        vehicleId: vehicles.vehicle1._id,
        rating: 4.8,
        totalTrips: 450,
        totalEarnings: 125000,
        acceptanceRate: 92,
        cancellationRate: 3,
        isVerified: true,
        verificationStatus: 'verified',
        availability: {
            isAvailable: true,
            workingHours: {
                start: '06:00',
                end: '22:00'
            }
        }
    });

    const driverProfile2 = await DriverProfile.create({
        userId: users.driver2._id,
        name: 'Amit Patel',
        profileImage: CLOUDINARY_IMAGES.drivers.male2,
        licenseNumber: 'DL0987654321',
        licenseExpiry: new Date('2028-06-30'),
        vehicleId: vehicles.vehicle2._id,
        rating: 4.9,
        totalTrips: 380,
        totalEarnings: 98000,
        acceptanceRate: 95,
        cancellationRate: 2,
        isVerified: true,
        verificationStatus: 'verified',
        availability: {
            isAvailable: false,
            workingHours: {
                start: '08:00',
                end: '20:00'
            }
        }
    });

    console.log('✅ Created 2 driver profiles\n');
    return { driverProfile1, driverProfile2 };
}

async function seedDocuments(users: any, vehicles: any) {
    console.log('📄 Creating documents...');

    // Driver 1 documents
    await Document.create({
        userId: users.driver1._id,
        type: 'license',
        documentNumber: 'DL1234567890',
        issueDate: new Date('2020-01-15'),
        expiryDate: new Date('2027-12-31'),
        fileUrl: CLOUDINARY_IMAGES.documents.license,
        status: 'verified',
        verifiedAt: new Date()
    });

    await Document.create({
        userId: users.driver1._id,
        vehicleId: vehicles.vehicle1._id,
        type: 'vehicle_rc',
        documentNumber: 'RC1234567890',
        issueDate: new Date('2022-03-10'),
        expiryDate: new Date('2037-03-10'),
        fileUrl: CLOUDINARY_IMAGES.documents.rc,
        status: 'verified',
        verifiedAt: new Date()
    });

    await Document.create({
        userId: users.driver1._id,
        vehicleId: vehicles.vehicle1._id,
        type: 'insurance',
        documentNumber: 'INS1234567890',
        issueDate: new Date('2024-01-01'),
        expiryDate: new Date('2025-01-01'),
        fileUrl: CLOUDINARY_IMAGES.documents.insurance,
        status: 'verified',
        verifiedAt: new Date()
    });

    // Driver 2 documents
    await Document.create({
        userId: users.driver2._id,
        type: 'license',
        documentNumber: 'DL0987654321',
        issueDate: new Date('2019-06-20'),
        expiryDate: new Date('2028-06-30'),
        fileUrl: CLOUDINARY_IMAGES.documents.license,
        status: 'verified',
        verifiedAt: new Date()
    });

    await Document.create({
        userId: users.driver2._id,
        vehicleId: vehicles.vehicle2._id,
        type: 'vehicle_rc',
        documentNumber: 'RC0987654321',
        issueDate: new Date('2023-02-15'),
        expiryDate: new Date('2038-02-15'),
        fileUrl: CLOUDINARY_IMAGES.documents.rc,
        status: 'verified',
        verifiedAt: new Date()
    });

    await Document.create({
        userId: users.driver2._id,
        vehicleId: vehicles.vehicle2._id,
        type: 'insurance',
        documentNumber: 'INS0987654321',
        issueDate: new Date('2024-02-01'),
        expiryDate: new Date('2025-02-01'),
        fileUrl: CLOUDINARY_IMAGES.documents.insurance,
        status: 'verified',
        verifiedAt: new Date()
    });

    console.log('✅ Created 6 documents\n');
}

async function seedBookings(users: any, vehicles: any) {
    console.log('📦 Creating bookings...');

    const bookings = [];
    const statuses: Array<'completed' | 'cancelled' | 'in_progress'> = ['completed', 'completed', 'completed', 'completed', 'cancelled'];
    const paymentMethods: Array<'cash' | 'online' | 'wallet'> = ['cash', 'online', 'wallet'];

    // Create 25 bookings for each rider (50 total)
    for (let i = 0; i < 50; i++) {
        const isRider1 = i < 25;
        const riderId = isRider1 ? users.rider1._id : users.rider2._id;
        const driverId = i % 2 === 0 ? users.driver1._id : users.driver2._id;
        const vehicleId = i % 2 === 0 ? vehicles.vehicle1._id : vehicles.vehicle2._id;

        const daysAgo = Math.floor(i / 2);
        const createdAt = new Date();
        createdAt.setDate(createdAt.getDate() - daysAgo);

        const status = statuses[i % statuses.length];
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
            paymentMethod: paymentMethods[i % paymentMethods.length],
            paymentStatus: status === 'completed' ? 'paid' : 'pending',
            rating: status === 'completed' ? Math.floor(4 + Math.random() * 2) : undefined,
            startTime: createdAt,
            ...(status === 'completed' && {
                endTime: new Date(createdAt.getTime() + duration * 60000)
            })
        });

        bookings.push(booking);
    }

    console.log('✅ Created 50 bookings\n');
    return bookings;
}

async function seedTransactions(users: any, bookings: any) {
    console.log('💰 Creating transactions...');

    let transactionCount = 0;

    // Create transactions for completed bookings
    for (const booking of bookings) {
        if (booking.status === 'completed') {
            // Rider payment
            await Transaction.create({
                userId: booking.riderId,
                bookingId: booking._id,
                type: 'debit',
                amount: booking.fare,
                description: `Payment for trip ${booking.tripId}`,
                paymentMethod: booking.paymentMethod,
                status: 'completed',
                createdAt: booking.endTime || booking.startTime
            });

            // Driver earning
            const driverEarning = booking.fare * 0.8; // 80% to driver, 20% platform fee
            await Transaction.create({
                userId: booking.driverId,
                bookingId: booking._id,
                type: 'credit',
                amount: driverEarning,
                description: `Earning from trip ${booking.tripId}`,
                paymentMethod: booking.paymentMethod,
                status: 'completed',
                createdAt: booking.endTime || booking.startTime
            });

            transactionCount += 2;
        }
    }

    // Add some wallet top-ups for riders
    const topUpAmounts = [500, 1000, 2000];
    for (const rider of [users.rider1, users.rider2]) {
        for (let i = 0; i < 3; i++) {
            const daysAgo = i * 10;
            const createdAt = new Date();
            createdAt.setDate(createdAt.getDate() - daysAgo);

            await Transaction.create({
                userId: rider._id,
                type: 'credit',
                amount: topUpAmounts[i],
                description: 'Wallet top-up',
                paymentMethod: 'online',
                status: 'completed',
                createdAt
            });
            transactionCount++;
        }
    }

    console.log(`✅ Created ${transactionCount} transactions\n`);
}

async function seedNotifications(users: any) {
    console.log('🔔 Creating notifications...');

    const notificationTypes = ['trip', 'promo', 'system', 'payment'];
    const messages = [
        { title: 'Trip Completed', message: 'Your trip has been completed successfully', type: 'trip' },
        { title: 'New Promo Available', message: 'Get 20% off on your next ride', type: 'promo' },
        { title: 'Payment Successful', message: 'Your payment of ₹350 was successful', type: 'payment' },
        { title: 'Welcome to D-Drive', message: 'Thank you for joining D-Drive!', type: 'system' },
        { title: 'Driver Assigned', message: 'Your driver is on the way', type: 'trip' },
        { title: 'Wallet Recharged', message: 'Your wallet has been recharged with ₹500', type: 'payment' },
        { title: 'Rate Your Trip', message: 'How was your recent trip?', type: 'trip' },
        { title: 'Special Offer', message: 'Flat ₹100 off on rides above ₹500', type: 'promo' },
    ];

    let notificationCount = 0;

    // Create notifications for all users
    for (const user of [users.rider1, users.rider2, users.driver1, users.driver2]) {
        for (let i = 0; i < 10; i++) {
            const msg = messages[i % messages.length];
            const daysAgo = Math.floor(i / 2);
            const createdAt = new Date();
            createdAt.setDate(createdAt.getDate() - daysAgo);

            await Notification.create({
                userId: user._id,
                title: msg.title,
                message: msg.message,
                type: msg.type,
                isRead: i < 3, // First 3 are read
                createdAt
            });
            notificationCount++;
        }
    }

    console.log(`✅ Created ${notificationCount} notifications\n`);
}

async function seedDatabase() {
    try {
        console.log('🚀 Starting database seeding...\n');
        console.log(`📡 Connecting to: ${MONGODB_URI}\n`);

        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');

        // Clear existing data
        await clearDatabase();

        // Seed data in order
        const users = await seedUsers();
        const locations = await seedLocations(users);
        await seedRiderProfiles(users, locations);
        const vehicles = await seedVehicles(users);
        await seedDriverProfiles(users, vehicles);
        await seedDocuments(users, vehicles);
        const bookings = await seedBookings(users, vehicles);
        await seedTransactions(users, bookings);
        await seedNotifications(users);

        console.log('\n🎉 Database seeding completed successfully!\n');
        console.log('📊 Summary:');
        console.log('  - 5 Users (2 riders, 2 drivers, 1 admin)');
        console.log('  - 2 Rider Profiles');
        console.log('  - 2 Driver Profiles');
        console.log('  - 5 Saved Locations');
        console.log('  - 2 Vehicles');
        console.log('  - 6 Documents');
        console.log('  - 50 Bookings');
        console.log('  - ~100+ Transactions');
        console.log('  - 40 Notifications\n');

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

// Run the seed function
seedDatabase();
