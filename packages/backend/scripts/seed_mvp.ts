import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import path from 'path';

import User from '../src/models/User';
import RiderProfile from '../src/models/RiderProfile';
import DriverProfile from '../src/models/DriverProfile';
import Vehicle from '../src/models/Vehicle';
import Trip from '../src/models/Trip';
import Document from '../src/models/Document';
import Location from '../src/models/Location';
import Transaction from '../src/models/Transaction';
import Earning from '../src/models/Earning';
import ActivityLog from '../src/models/ActivityLog';
import OTP from '../src/models/OTP';

dotenv.config({ path: path.join(__dirname, '../.env') });

/**
 * ============================================================
 * ROLE-BASED DATA SEEDING (MANDATORY)
 * ------------------------------------------------------------
 * - Each USER has their OWN isolated data
 * - Data is linked strictly via userId
 * - Rider & Driver data NEVER overlap
 * - No shared dummy JSON
 * - Login → Token → userId → DB → role-based response
 * ============================================================
 */

const seedData = async () => {
    try {
        console.log('🌱 Starting MVP Seed...');

        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        if (!uri) {
            throw new Error('❌ MONGODB_URI or MONGO_URI is not defined in .env');
        }

        await mongoose.connect(uri);

        /**
         * ------------------------------------------------------------
         * CLEAR EXISTING DATA
         * ------------------------------------------------------------
         */
        await User.deleteMany({});
        await RiderProfile.deleteMany({});
        await DriverProfile.deleteMany({});
        await Vehicle.deleteMany({});
        await Trip.deleteMany({});
        await Document.deleteMany({});
        await Location.deleteMany({});
        await Transaction.deleteMany({});
        await Earning.deleteMany({});
        await ActivityLog.deleteMany({});
        await OTP.deleteMany({});

        /**
         * ------------------------------------------------------------
         * COMMON PASSWORD (FOR EASY LOGIN)
         * ------------------------------------------------------------
         */
        const passwordHash = await bcrypt.hash('password123', 10);

        /**
         * ------------------------------------------------------------
         * USER IDS (EACH USER IS UNIQUE)
         * ------------------------------------------------------------
         */
        const rider1Id = new mongoose.Types.ObjectId();
        const rider2Id = new mongoose.Types.ObjectId();
        const driver1Id = new mongoose.Types.ObjectId();
        const driver2Id = new mongoose.Types.ObjectId();

        /**
         * ------------------------------------------------------------
         * VEHICLE / LOCATION / DOCUMENT IDS (USER-SCOPED)
         * ------------------------------------------------------------
         */
        const vehicle1Id = new mongoose.Types.ObjectId();
        const vehicle2Id = new mongoose.Types.ObjectId();
        const vehicle3Id = new mongoose.Types.ObjectId();

        const locHome1Id = new mongoose.Types.ObjectId();
        const locOffice1Id = new mongoose.Types.ObjectId();
        const locHome2Id = new mongoose.Types.ObjectId();

        const docRc1Id = new mongoose.Types.ObjectId();
        const docIns1Id = new mongoose.Types.ObjectId();
        const docDl1Id = new mongoose.Types.ObjectId();
        const docPcc1Id = new mongoose.Types.ObjectId();
        const docDl2Id = new mongoose.Types.ObjectId();

        /**
         * ============================================================
         * 1️⃣ RIDERS (ROLE = rider)
         * ============================================================
         */

        // ---------------- RIDER 1 ----------------
        await User.create({
            _id: rider1Id,
            name: 'Rohan Sharma',
            email: 'rohan@example.com',
            phone: '+919988776655',
            role: 'rider',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        });

        await RiderProfile.create({
            userId: rider1Id,
            name: 'Rohan Sharma',
            profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
            emergencyContact: {
                name: 'Suresh Sharma',
                phone: '+919876543299',
                relationship: 'Father'
            },
            vehicles: [vehicle1Id],
            savedLocations: [locHome1Id, locOffice1Id],
            preferences: {
                language: 'en',
                notificationEnabled: true
            }
        });

        /**
         * Rider 1 – Saved Locations (User-specific)
         */
        await Location.create([
            {
                _id: locHome1Id,
                userId: rider1Id,
                name: 'Home',
                address: 'Madhapur, Hyderabad',
                coordinates: { lat: 17.4485, lng: 78.3846 },
                type: 'home'
            },
            {
                _id: locOffice1Id,
                userId: rider1Id,
                name: 'Office',
                address: 'Gachibowli, Hyderabad',
                coordinates: { lat: 17.4401, lng: 78.3489 },
                type: 'work'
            }
        ]);

        /**
         * Rider 1 – Vehicle & Vehicle Documents
         */
        await Vehicle.create({
            _id: vehicle1Id,
            riderId: rider1Id,
            make: 'Maruti Suzuki',
            vehicleModel: 'Swift Dzire',
            plateNumber: 'TS07EK1234',
            transmission: 'manual',
            fuelType: 'diesel',
            category: 'sedan',
            documents: [docRc1Id, docIns1Id],
            isVerified: true
        });

        await Document.create([
            {
                _id: docRc1Id,
                ownerType: 'vehicle',
                ownerId: vehicle1Id,
                type: 'RC',
                url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
                status: 'verified'
            },
            {
                _id: docIns1Id,
                ownerType: 'vehicle',
                ownerId: vehicle1Id,
                type: 'INSURANCE',
                url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
                status: 'verified'
            }
        ]);

        /**
         * Rider 1 – Wallet Transactions (USER-SCOPED)
         */
        await Transaction.create({
            userId: rider1Id,
            amount: 450,
            type: 'debit',
            title: 'Trip Payment',
            description: 'Trip to Gachibowli',
            status: 'completed'
        });

        /**
         * ---------------- RIDER 2 ----------------
         * (Same structure, separate data, separate IDs)
         */
        await User.create({
            _id: rider2Id,
            name: 'Priya Singh',
            email: 'priya@example.com',
            phone: '+919876543210',
            role: 'rider',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        });

        await RiderProfile.create({
            userId: rider2Id,
            name: 'Priya Singh',
            profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
            savedLocations: [locHome2Id],
            vehicles: [vehicle2Id, vehicle3Id]
        });

        await Location.create({
            _id: locHome2Id,
            userId: rider2Id,
            name: 'Home',
            address: 'Jubilee Hills, Hyderabad',
            coordinates: { lat: 17.4326, lng: 78.4071 },
            type: 'home'
        });

        /**
         * ============================================================
         * 2️⃣ DRIVERS (ROLE = driver)
         * ============================================================
         */

        // ---------------- DRIVER 1 ----------------
        await User.create({
            _id: driver1Id,
            name: 'Vikram Malhotra',
            email: 'vikram@example.com',
            phone: '+911122334455',
            role: 'driver',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        });

        await DriverProfile.create({
            userId: driver1Id,
            name: 'Vikram Malhotra',
            experienceYears: 5,
            rating: 4.8,
            isOnline: true,
            documents: [docDl1Id, docPcc1Id]
        });

        await Document.create([
            {
                _id: docDl1Id,
                ownerType: 'driver',
                ownerId: driver1Id,
                type: 'DL',
                url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
                status: 'verified'
            },
            {
                _id: docPcc1Id,
                ownerType: 'driver',
                ownerId: driver1Id,
                type: 'PCC',
                url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
                status: 'verified'
            }
        ]);

        /**
         * Driver 1 – Earnings (USER-SCOPED)
         */
        await Earning.create({
            driverId: driver1Id,
            amount: 400,
            type: 'trip',
            status: 'processed'
        });

        // ---------------- DRIVER 2 ----------------
        await User.create({
            _id: driver2Id,
            name: 'Amit Verma',
            email: 'amit@example.com',
            phone: '+915566778899',
            role: 'driver',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        });

        await DriverProfile.create({
            userId: driver2Id,
            name: 'Amit Verma',
            experienceYears: 2,
            rating: 4.5,
            isOnline: false,
            documents: [docDl2Id]
        });

        await Document.create({
            _id: docDl2Id,
            ownerType: 'driver',
            ownerId: driver2Id,
            type: 'DL',
            url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
            status: 'verified'
        });

        /**
         * ============================================================
         * ACTIVITY LOGS (USER-SPECIFIC)
         * ============================================================
         */
        await ActivityLog.create({
            userId: rider1Id,
            action: 'LOGIN',
            entity: 'auth',
            metadata: { details: 'Login successful' },
            timestamp: new Date()
        });

        console.log('✅ Seed Data Successfully Created');
        console.log('🔑 TEST CREDENTIALS READY');

        process.exit(0);
    } catch (e: any) {
        console.error('❌ Seed Failed', e.message);
        process.exit(1);
    }
};

seedData();
