
/**
 * Database Seed Script for DDriveDatabase
 * 
 * This script populates the MongoDB database with realistic dummy data for:
 * - Users (Riders & Drivers)
 * - Rider Profiles
 * - Driver Profiles
 * - Vehicles
 * - Documents
 * - Bookings
 * - Earnings
 * - Locations
 * - Notifications
 * 
 * Run: npx ts-node src/scripts/seed.ts
 */

import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import Vehicle from '../models/Vehicle';
import Document from '../models/Document';
import Booking from '../models/Booking';
import Earning from '../models/Earning';
import Location from '../models/Location';
import Notification from '../models/Notification';

// MongoDB Connection
const MONGODB_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/DDriveDatabase';

// Dummy Cloudinary URL Generator
const cloudinaryUrl = (role: string, id: string, file: string) =>
    `https://res.cloudinary.com/ddrive/${role}/${id}/${file}.jpg`;

// Indian Names
const indianNames = {
    male: ['Rajesh Kumar', 'Amit Sharma', 'Suresh Patel', 'Vijay Singh', 'Ravi Reddy', 'Kiran Kumar', 'Anil Verma', 'Manoj Gupta', 'Prakash Rao', 'Sanjay Mehta', 'Ramesh Nair', 'Deepak Joshi', 'Ashok Desai', 'Vinod Iyer', 'Mukesh Agarwal', 'Naveen Pillai', 'Rohit Malhotra', 'Sandeep Kapoor', 'Ajay Bhat', 'Pradeep Menon'],
    female: ['Priya Sharma', 'Anjali Patel', 'Sneha Reddy', 'Kavita Singh', 'Pooja Gupta', 'Neha Verma', 'Divya Kumar', 'Swati Joshi', 'Ritu Mehta', 'Sunita Nair', 'Meera Desai', 'Lakshmi Iyer']
};

// Hyderabad & Bangalore Coordinates
const locations = {
    hyderabad: [
        { name: 'Hitech City', lat: 17.4485, lng: 78.3908, address: 'Hitech City, Hyderabad' },
        { name: 'Gachibowli', lat: 17.4399, lng: 78.3489, address: 'Gachibowli, Hyderabad' },
        { name: 'Madhapur', lat: 17.4475, lng: 78.3919, address: 'Madhapur, Hyderabad' },
        { name: 'Banjara Hills', lat: 17.4239, lng: 78.4738, address: 'Banjara Hills, Hyderabad' },
        { name: 'Jubilee Hills', lat: 17.4326, lng: 78.4071, address: 'Jubilee Hills, Hyderabad' },
        { name: 'Secunderabad', lat: 17.4399, lng: 78.4983, address: 'Secunderabad, Hyderabad' },
    ],
    bangalore: [
        { name: 'Koramangala', lat: 12.9352, lng: 77.6245, address: 'Koramangala, Bangalore' },
        { name: 'Indiranagar', lat: 12.9716, lng: 77.6412, address: 'Indiranagar, Bangalore' },
        { name: 'Whitefield', lat: 12.9698, lng: 77.7499, address: 'Whitefield, Bangalore' },
        { name: 'Electronic City', lat: 12.8456, lng: 77.6603, address: 'Electronic City, Bangalore' },
    ]
};

const allLocations = [...locations.hyderabad, ...locations.bangalore];

// Helper: Random element from array
const random = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Helper: Random date in past N days
const randomPastDate = (days: number) => {
    const now = new Date();
    return new Date(now.getTime() - Math.random() * days * 24 * 60 * 60 * 1000);
};

// Helper: Random phone number
const randomPhone = () => `+91${Math.floor(Math.random() * 9000000000) + 1000000000}`;

async function seedDatabase() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to DDriveDatabase\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Promise.all([
            User.deleteMany({}),
            RiderProfile.deleteMany({}),
            DriverProfile.deleteMany({}),
            Vehicle.deleteMany({}),
            Document.deleteMany({}),
            Booking.deleteMany({}),
            Earning.deleteMany({}),
            Location.deleteMany({}),
            Notification.deleteMany({})
        ]);
        console.log('✅ Database cleared\n');

        const hashedPassword = await bcrypt.hash('password123', 10);

        // ========== PHASE 1: CREATE DRIVERS ==========
        console.log('👨‍✈️ Creating Drivers...');
        const drivers = [];
        const driverProfiles = [];

        const mainDrivers = [
            { name: 'Abhinav Sharma', email: 'abhinav@ddrive.com', phone: '+919876543210', experience: 8, trans: 'both' },
            { name: 'Basheer Khan', email: 'basheer@ddrive.com', phone: '+918765432109', experience: 5, trans: 'manual' }
        ];

        for (let i = 0; i < 20; i++) {
            let name, email, phone, experience, transmission;

            if (i < mainDrivers.length) {
                name = mainDrivers[i].name;
                email = mainDrivers[i].email;
                phone = mainDrivers[i].phone;
                experience = mainDrivers[i].experience;
                transmission = mainDrivers[i].trans;
            } else {
                name = random(indianNames.male);
                email = `driver${i + 1}@ddrive.com`;
                phone = randomPhone();
                experience = Math.floor(Math.random() * 13) + 2;
                transmission = random(['manual', 'automatic', 'both']);
            }

            // Create User
            const driverUser = await User.create({
                name,
                role: 'driver',
                phone,
                email,
                password: hashedPassword,
                isVerified: true,
                status: 'active'
            });

            drivers.push(driverUser);

            // Create Documents (License + PCC + Aadhaar)
            const licenseDoc = await Document.create({
                ownerType: 'driver',
                ownerId: driverUser._id,
                type: 'DL',
                url: cloudinaryUrl('driver', driverUser._id.toString(), 'license'),
                status: 'verified',
                expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000 * 5),
                metadata: { number: `DL${Math.floor(Math.random() * 1000000)}` }
            });

            const pccDoc = await Document.create({
                ownerType: 'driver',
                ownerId: driverUser._id,
                type: 'PCC',
                url: cloudinaryUrl('driver', driverUser._id.toString(), 'pcc'),
                status: 'verified',
                expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000 * 3)
            });

            const aadharDoc = await Document.create({
                ownerType: 'driver',
                ownerId: driverUser._id,
                type: 'AADHAR',
                url: cloudinaryUrl('driver', driverUser._id.toString(), 'aadhar'),
                status: 'verified',
                metadata: { number: `${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}` }
            });

            // Create Driver Profile
            const loc = random(allLocations);
            const profile = await (DriverProfile as any).create({
                userId: driverUser._id,
                name,
                profileImage: i === 0
                    ? 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop' // Abhinav
                    : i === 1
                        ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop' // Basheer
                        : cloudinaryUrl('driver', driverUser._id.toString(), 'profile'),
                experienceYears: experience,
                transmissionExpertise: transmission,
                rating: i < 2 ? 4.9 : 3.5 + Math.random() * 1.5,
                totalRatings: Math.floor(Math.random() * 500) + 100,
                isOnline: i < 2 ? true : Math.random() > 0.5,
                onboardingStatus: 'verified',
                documents: [licenseDoc._id, pccDoc._id, aadharDoc._id],
                currentLocation: {
                    type: 'Point',
                    coordinates: [loc.lng, loc.lat],
                    heading: Math.floor(Math.random() * 360),
                    updatedAt: new Date()
                },
                bankDetails: {
                    bankName: random(['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank']),
                    accountHolderName: name,
                    accountNumber: `XXXXXX${Math.floor(1000 + Math.random() * 9000)}`,
                    ifscCode: 'BANK0123456'
                },
                preferences: {
                    language: 'en',
                    notifications: true,
                    theme: 'dark'
                },
                joinedAt: randomPastDate(365)
            });

            driverProfiles.push(profile);
        }

        console.log(`✅ Created ${drivers.length} drivers with profiles and documents\n`);

        // ========== PHASE 2: CREATE RIDERS ==========
        console.log('🚗 Creating 15 Riders...');
        const riders = [];
        const riderProfiles = [];
        const allVehicles = [];

        for (let i = 0; i < 15; i++) {
            const name = Math.random() > 0.7 ? random(indianNames.female) : random(indianNames.male);
            const phone = randomPhone();

            // Create User
            const riderUser = await User.create({
                name,
                role: 'rider',
                phone,
                email: `rider${i + 1}@ddrive.com`,
                password: hashedPassword,
                isVerified: true,
                status: 'active'
            });

            riders.push(riderUser);

            // Create 1-3 vehicles per rider
            const numVehicles = Math.floor(Math.random() * 3) + 1;
            const vehicleIds = [];

            for (let v = 0; v < numVehicles; v++) {
                const makes = ['Maruti', 'Hyundai', 'Honda', 'Toyota', 'Tata', 'Mahindra'];
                const models = ['Swift', 'i20', 'City', 'Fortuner', 'Nexon', 'XUV700'];

                const vehicle = await Vehicle.create({
                    riderId: riderUser._id,
                    make: random(makes),
                    vehicleModel: random(models),
                    plateNumber: `TS${Math.floor(Math.random() * 99) + 1}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9000) + 1000}`,
                    transmission: random(['manual', 'automatic']),
                    fuelType: random(['petrol', 'diesel', 'cng']),
                    category: random(['hatchback', 'sedan', 'suv']),
                    insuranceExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
                    isVerified: Math.random() > 0.3
                });

                // Create RC Document
                const rcDoc = await Document.create({
                    ownerType: 'vehicle',
                    ownerId: vehicle._id,
                    type: 'RC',
                    url: cloudinaryUrl('vehicle', vehicle._id.toString(), 'rc'),
                    status: vehicle.isVerified ? 'verified' : 'pending'
                });

                vehicle.documents = [rcDoc._id];
                await vehicle.save();

                vehicleIds.push(vehicle._id);
                allVehicles.push(vehicle);
            }

            // Create Saved Locations (Home, Office)
            const homeLoc = random(allLocations);
            const workLoc = random(allLocations);

            const homeLocation = await Location.create({
                userId: riderUser._id,
                name: 'Home',
                address: homeLoc.address,
                coordinates: { lat: homeLoc.lat, lng: homeLoc.lng },
                type: 'home'
            });

            const workLocation = await Location.create({
                userId: riderUser._id,
                name: 'Office',
                address: workLoc.address,
                coordinates: { lat: workLoc.lat, lng: workLoc.lng },
                type: 'work'
            });

            // Create Rider Profile
            const profile = await RiderProfile.create({
                userId: riderUser._id,
                name,
                profileImage: cloudinaryUrl('rider', riderUser._id.toString(), 'profile'),
                emergencyContact: {
                    name: random([...indianNames.male, ...indianNames.female]),
                    phone: randomPhone(),
                    relationship: random(['Spouse', 'Parent', 'Sibling', 'Friend'])
                },
                vehicles: vehicleIds,
                savedLocations: [homeLocation._id, workLocation._id],
                preferences: {
                    language: 'en',
                    notificationEnabled: true
                },
                joinedAt: randomPastDate(730)
            });

            riderProfiles.push(profile);
        }

        console.log(`✅ Created ${riders.length} riders with ${allVehicles.length} vehicles\n`);

        // ========== PHASE 3: CREATE BOOKINGS & TRIP HISTORY ==========
        console.log('📋 Creating Bookings & Trip History...');
        const bookings = [];
        const earnings = [];

        for (let i = 0; i < 70; i++) {
            const rider = random(riders);
            let driver;

            if (i < 10) driver = drivers[0]; // Driver 1 gets first 10
            else if (i < 20) driver = drivers[1]; // Driver 2 gets next 10
            else driver = random(drivers);

            const vehicle = random(allVehicles.filter(v => v.riderId.equals(rider._id)));

            if (!vehicle) continue;

            const startLoc = random(allLocations);
            const endLoc = random(allLocations);
            const distance = Math.random() * 30 + 5; // 5-35 km
            const fare = distance * (15 + Math.random() * 10); // ₹15-25 per km

            const booking = await Booking.create({
                tripId: `TRIP-${1000 + i}`,
                riderId: rider._id,
                driverId: driver._id,
                vehicleId: vehicle._id,
                startLocation: {
                    address: startLoc.address,
                    coordinates: [startLoc.lng, startLoc.lat]
                },
                endLocation: {
                    address: endLoc.address,
                    coordinates: [endLoc.lng, endLoc.lat]
                },
                status: random(['completed', 'completed', 'completed', 'cancelled']),
                fare: Math.round(fare),
                distance: Math.round(distance * 10) / 10,
                duration: Math.round(distance * 2 + Math.random() * 20),
                startTime: randomPastDate(90),
                endTime: randomPastDate(89),
                paymentMethod: random(['cash', 'online', 'wallet']),
                paymentStatus: 'paid',
                rating: Math.random() > 0.3 ? Math.floor(Math.random() * 2) + 4 : undefined
            });

            bookings.push(booking);

            // Create Earning for driver
            if (booking.status === 'completed') {
                const earning = await Earning.create({
                    driverId: driver._id,
                    bookingId: booking._id,
                    amount: Math.round(fare * 0.8), // Driver gets 80%
                    currency: 'INR',
                    type: 'trip',
                    status: 'processed',
                    date: booking.endTime
                });
                earnings.push(earning);
            }
        }

        console.log(`✅ Created ${bookings.length} bookings and ${earnings.length} earnings\n`);

        // ========== PHASE 4: CREATE NOTIFICATIONS ==========
        console.log('🔔 Creating Notifications...');
        const notifications = [];

        for (const driver of drivers.slice(0, 10)) {
            await Notification.create({
                userId: driver._id,
                title: 'New Ride Request',
                message: 'You have a new ride request from Hitech City',
                type: 'info',
                isRead: Math.random() > 0.5
            });
        }

        for (const rider of riders.slice(0, 5)) {
            await Notification.create({
                userId: rider._id,
                title: 'Driver Assigned',
                message: 'Your driver is on the way',
                type: 'success',
                isRead: Math.random() > 0.3
            });
        }

        console.log('✅ Created notifications\n');

        // ========== SUMMARY ==========
        console.log('═══════════════════════════════════════');
        console.log('📊 SEED SUMMARY');
        console.log('═══════════════════════════════════════');
        console.log(`👥 Users: ${drivers.length + riders.length}`);
        console.log(`   ├─ Drivers: ${drivers.length}`);
        console.log(`   └─ Riders: ${riders.length}`);
        console.log(`🚗 Vehicles: ${allVehicles.length}`);
        console.log(`📄 Documents: ${await Document.countDocuments()}`);
        console.log(`📍 Locations: ${await Location.countDocuments()}`);
        console.log(`🎫 Bookings: ${bookings.length}`);
        console.log(`💰 Earnings: ${earnings.length}`);
        console.log(`🔔 Notifications: ${await Notification.countDocuments()}`);
        console.log('═══════════════════════════════════════\n');

        console.log('✅ Database seeding completed successfully!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
}

// Run seed
seedDatabase();
