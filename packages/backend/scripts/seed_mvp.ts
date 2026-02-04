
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

const seedData = async () => {
    try {
        console.log('🌱 Starting MVP Seed...');
        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        if (!uri) {
            throw new Error('❌ MONGODB_URI or MONGO_URI is not defined in .env');
        }
        console.log(`🔌 Attempting to connect to: ${uri.substring(0, 15)}...`);

        await mongoose.connect(uri);

        // --- Clear Existing Data ---
        console.log('🧹 Clearing existing data...');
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

        // --- Common Data ---
        const passwordHash = await bcrypt.hash('password123', 10);

        // --- IDs ---
        const rider1Id = new mongoose.Types.ObjectId();
        const rider2Id = new mongoose.Types.ObjectId();
        const driver1Id = new mongoose.Types.ObjectId();
        const driver2Id = new mongoose.Types.ObjectId();

        const vehicle1Id = new mongoose.Types.ObjectId(); // Rider 1
        const vehicle2Id = new mongoose.Types.ObjectId(); // Rider 2
        const vehicle3Id = new mongoose.Types.ObjectId(); // Rider 2

        const locHome1Id = new mongoose.Types.ObjectId();
        const locOffice1Id = new mongoose.Types.ObjectId();
        const locHome2Id = new mongoose.Types.ObjectId();

        const docRc1Id = new mongoose.Types.ObjectId();
        const docIns1Id = new mongoose.Types.ObjectId();

        const docDl1Id = new mongoose.Types.ObjectId();
        const docPcc1Id = new mongoose.Types.ObjectId();

        const docDl2Id = new mongoose.Types.ObjectId();

        // --- 1. RIDERS ---
        console.log('👤 Creating Riders...');

        // Rider 1: Rohan Sharma
        await User.create({
            _id: rider1Id,
            name: 'Rohan Sharma',
            phone: '+919988776655',
            role: 'rider',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        } as any);

        // Rider 1 Profile
        await RiderProfile.create({
            userId: rider1Id,
            name: 'Rohan Sharma',
            profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
            email: 'rohan.sharma@example.com',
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
        } as any);

        // Rider 1 Locations
        await Location.create({
            _id: locHome1Id,
            userId: rider1Id,
            name: 'Home',
            address: 'Flat 402, Sunshine Apartments, Madhapur, Hyderabad',
            coordinates: { lat: 17.4485, lng: 78.3846 },
            type: 'home'
        } as any);
        await Location.create({
            _id: locOffice1Id,
            userId: rider1Id,
            name: 'Office',
            address: 'Tech Park, Building 2, Gachibowli, Hyderabad',
            coordinates: { lat: 17.4401, lng: 78.3489 },
            type: 'work'
        } as any);

        // Rider 1 Vehicle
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
        } as any);

        // Rider 1 Vehicle Docs
        const expiryDate = new Date();
        expiryDate.setFullYear(expiryDate.getFullYear() + 1);
        await Document.create([
            {
                _id: docRc1Id,
                ownerType: 'vehicle',
                ownerId: vehicle1Id,
                type: 'RC',
                url: 'https://images.sampleforms.com/wp-content/uploads/2019/09/RC-Transfer-Form-1.jpg',
                status: 'verified'
            },
            {
                _id: docIns1Id,
                ownerType: 'vehicle',
                ownerId: vehicle1Id,
                type: 'INSURANCE',
                url: 'https://images.sampleforms.com/wp-content/uploads/2017/02/Vehicle-Insurance-Certificate.jpg',
                status: 'verified',
                expiryDate: expiryDate
            }
        ]);
        console.log('✅ Rider 1 Created');


        // Rider 2: Priya Singh
        await User.create({
            _id: rider2Id,
            phone: '+919876543210',
            role: 'rider',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        } as any);

        await RiderProfile.create({
            userId: rider2Id,
            name: 'Priya Singh',
            profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
            savedLocations: [locHome2Id],
            vehicles: [vehicle2Id, vehicle3Id]
        } as any);

        await Location.create({
            _id: locHome2Id,
            userId: rider2Id,
            name: 'Home',
            address: 'Villa 23, Palm Meadows, Jubilee Hills, Hyderabad',
            coordinates: { lat: 17.4326, lng: 78.4071 },
            type: 'home'
        } as any);

        await Vehicle.create({
            _id: vehicle2Id,
            riderId: rider2Id,
            make: 'Hyundai',
            vehicleModel: 'Creta',
            plateNumber: 'TS09AM5678',
            transmission: 'automatic',
            fuelType: 'petrol',
            category: 'suv',
            isVerified: true
        } as any);

        await Vehicle.create({
            _id: vehicle3Id,
            riderId: rider2Id,
            make: 'Honda',
            vehicleModel: 'City',
            plateNumber: 'TS09ZZ9999',
            transmission: 'automatic',
            fuelType: 'petrol',
            category: 'sedan',
            isVerified: true
        } as any);

        // --- 2. DRIVERS ---
        console.log('🚕 Creating Drivers...');

        // Driver 1: Vikram Malhotra
        await User.create({
            _id: driver1Id,
            phone: '+911122334455',
            role: 'driver',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        });

        await DriverProfile.create({
            userId: driver1Id,
            name: 'Vikram Malhotra',
            profileImage: 'https://randomuser.me/api/portraits/men/85.jpg',
            experienceYears: 5,
            transmissionExpertise: 'both',
            rating: 4.8,
            totalRatings: 120,
            isOnline: true,
            currentLocation: {
                type: 'Point',
                coordinates: [78.3846, 17.4485], // Near Hitech City
                updatedAt: new Date()
            },
            documents: [docDl1Id, docPcc1Id],
            bankDetails: {
                bankName: 'HDFC Bank',
                accountHolderName: 'Vikram Malhotra',
                accountNumber: '50100234567890',
                ifscCode: 'HDFC0001234',
                branch: 'Madhapur'
            }
        });

        await Document.create([
            {
                _id: docDl1Id,
                ownerType: 'driver',
                ownerId: driver1Id,
                type: 'DL',
                url: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Driving_license_India_smart_card.png',
                status: 'verified',
                expiryDate: new Date('2030-01-01')
            },
            {
                _id: docPcc1Id,
                ownerType: 'driver',
                ownerId: driver1Id,
                type: 'PCC',
                url: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Police_Clearance_Certificate_India.jpg',
                status: 'verified'
            }
        ]);
        console.log('✅ Driver 1 Created');


        // Driver 2: Amit Verma
        await User.create({
            _id: driver2Id,
            phone: '+915566778899',
            role: 'driver',
            password: passwordHash,
            isVerified: true,
            status: 'active'
        } as any);

        await DriverProfile.create({
            userId: driver2Id,
            name: 'Amit Verma',
            profileImage: 'https://randomuser.me/api/portraits/men/51.jpg',
            experienceYears: 2,
            transmissionExpertise: 'manual',
            rating: 4.5,
            totalRatings: 45,
            isOnline: false,
            documents: [docDl2Id]
        } as any);

        await Document.create({
            _id: docDl2Id,
            ownerType: 'driver',
            ownerId: driver2Id,
            type: 'DL',
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Driving_license_India_smart_card.png',
            status: 'verified',
            expiryDate: new Date('2028-05-20')
        } as any);
        console.log('✅ Driver 2 Created');

        // --- 3. TRIPS & HISTORY ---
        console.log('🚗 Creating Trips & History...');

        // Trip 1: Completed (Rider 1 + Driver 1)
        const trip1Date = new Date();
        trip1Date.setDate(trip1Date.getDate() - 2); // 2 days ago

        const trip1Id = new mongoose.Types.ObjectId();
        await Trip.create({
            _id: trip1Id,
            rider: rider1Id,
            driver: driver1Id,
            pickup: {
                lat: 17.4485,
                lng: 78.3846,
                name: 'Home (Madhapur)',
                address: 'Flat 402, Sunshine Apartments'
            },
            dropoff: {
                lat: 17.4401,
                lng: 78.3489,
                name: 'Office (Gachibowli)',
                address: 'Tech Park, Building 2'
            },
            status: 'completed',
            vehicleType: 'sedan',
            fare: 450,
            distance: 12.5,
            duration: 45,
            rating: 5,
            review: 'Great drive, very professional!',
            paymentMethod: 'cash',
            paymentStatus: 'completed',
            createdAt: trip1Date,
            startedAt: new Date(trip1Date.getTime() + 1000 * 60 * 10), // +10 mins
            completedAt: new Date(trip1Date.getTime() + 1000 * 60 * 55) // +55 mins
        } as any);

        // Trip 1 Transaction (Cash payment recorded as completed transaction)
        await Transaction.create({
            userId: rider1Id,
            tripId: trip1Id,
            amount: 450,
            type: 'debit',
            title: 'Trip Payment',
            description: 'Payment for trip to Gachibowli',
            method: 'cash',
            status: 'completed',
            createdAt: new Date(trip1Date.getTime() + 1000 * 60 * 55)
        } as any);

        // Driver Earning for Trip 1
        await Earning.create({
            driverId: driver1Id,
            bookingId: trip1Id,
            amount: 400, // Post commission
            type: 'trip',
            status: 'processed',
            date: new Date(trip1Date.getTime() + 1000 * 60 * 55)
        } as any);


        // Trip 2: Cancelled (Rider 1, No Driver)
        const trip2Date = new Date();
        trip2Date.setDate(trip2Date.getDate() - 5);
        await Trip.create({
            rider: rider1Id,
            pickup: {
                lat: 17.4485,
                lng: 78.3846,
                name: 'Home',
                address: 'Madhapur'
            },
            dropoff: {
                lat: 17.3850,
                lng: 78.4867,
                name: 'Charminar',
                address: 'Hyderabad Old City'
            },
            status: 'cancelled',
            cancelledBy: 'rider',
            cancelReason: 'Changed plans',
            vehicleType: 'suv',
            fare: 800,
            distance: 22,
            duration: 60,
            paymentMethod: 'online',
            createdAt: trip2Date
        } as any);
        console.log('✅ Trips Created');

        // Trip 3: Completed (Rider 2, Driver 1 - Wait, Driver 1 works a lot! Or let's use Driver 2? Driver 2 is manual expert, Vehicle is automatic? No driver was created without vehicle link in seed but in reality driver drives Rider's car. Ah, the model is "User hiring a driver". So Driver drives existing vehicle of Rider? Or Driver brings car?
        // User Request: "Rider = Vehicle owner hiring a driver". "Driver = Chauffeur".
        // So User (Rider) owns current vehicle `vehicle1Id`. Driver drives THAT vehicle. 
        // My Trip model has `driver` and `rider`. It doesn't explicitly link Vehicle used in the trip to the Rider's vehicle list, but `Trip.vehicleType` implies it. 
        // Ideally Trip should reference the Vehicle used.
        // `Trip.ts` doesn't have `vehicleId` field, only `vehicleType`. That's okay for MVP. 
        // IMPORTANT: The Platform Model is "Driver Booking". Rider owns vehicle.

        // Let's add an active trip maybe? No, request said "Trips history (completed / cancelled)". Not active.

        // Activity Logs
        await ActivityLog.create({
            userId: rider1Id,
            action: 'LOGIN',
            entity: 'user',
            metadata: { details: 'Logged in successfully' },
            timestamp: new Date()
        } as any);

        console.log('✅ Seed Data Successfully Created!');
        console.log('🔑 CREDENTIALS:');
        console.log('   Rider 1: +919988776655 / password123');
        console.log('   Rider 2: +919876543210 / password123');
        console.log('   Driver 1: +911122334455 / password123');
        console.log('   Driver 2: +915566778899 / password123');

        process.exit(0);
    } catch (e: any) {
        console.error('❌ Seed Failed!');
        console.error('Message:', e.message);
        if (e.errors) {
            Object.keys(e.errors).forEach(key => {
                console.error(`Validation Error on ${key}: ${e.errors[key].message}`);
            });
        }
        process.exit(1);
    }
};

seedData();
