import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import Trip from '../models/Trip';
import Vehicle from '../models/Vehicle';
import Wallet from '../models/Wallet';
import Transaction from '../models/Transaction';
import Rating from '../models/Rating';
import Document from '../models/Document';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI;

const seedDDrive = async () => {
  try {
    if (!MONGODB_URI) throw new Error('MONGO_URI not found');

    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected.');

    // Clear data
    console.log('Clearing old data (dropping collections)...');
    const collections = ['users', 'trips', 'vehicles', 'wallets', 'transactions', 'ratings', 'documents'];
    for (const collName of collections) {
      try {
        await mongoose.connection.db?.dropCollection(collName);
        console.log(`Dropped collection: ${collName}`);
      } catch (e) {
        // Collection might not exist
        console.log(`Collection ${collName} not found, skipping drop.`);
      }
    }

    const passwordHash = await bcrypt.hash('Password@123', 10);

    // 1. Create Admin
    console.log('Creating Admin...');
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@ddrive.com',
      phone: '+910000000000',
      passwordHash,
      role: 'admin',
      status: 'ACTIVE',
      verificationStatus: 'VERIFIED'
    });

    // 2. Create Riders
    console.log('Creating Riders...');
    const riders = await User.insertMany([
      {
        name: 'John Rider',
        email: 'john@rider.com',
        phone: '+919999999991',
        passwordHash,
        role: 'rider',
        status: 'ACTIVE',
        verificationStatus: 'VERIFIED',
        currentLocation: { type: 'Point', coordinates: [78.4867, 17.3850] }
      },
      {
        name: 'Jane Rider',
        email: 'jane@rider.com',
        phone: '+919999999992',
        passwordHash,
        role: 'rider',
        status: 'ACTIVE',
        verificationStatus: 'VERIFIED',
        currentLocation: { type: 'Point', coordinates: [77.5946, 12.9716] }
      }
    ]);

    // 3. Create Drivers
    console.log('Creating Drivers...');
    const drivers = await User.insertMany([
      {
        name: 'Sam Driver',
        email: 'sam@driver.com',
        phone: '+918888888881',
        passwordHash,
        role: 'driver',
        status: 'ACTIVE',
        verificationStatus: 'VERIFIED',
        isOnline: true,
        currentLocation: { type: 'Point', coordinates: [78.4886, 17.3888] }
      },
      {
        name: 'Sara Driver',
        email: 'sara@driver.com',
        phone: '+918888888882',
        passwordHash,
        role: 'driver',
        status: 'ACTIVE',
        verificationStatus: 'VERIFIED',
        isOnline: true,
        currentLocation: { type: 'Point', coordinates: [77.5999, 12.9777] }
      }
    ]);

    // 4. Create Wallets for everyone
    console.log('Creating Wallets...');
    const allUsers = [admin, ...riders, ...drivers];
    for (const user of allUsers) {
      await Wallet.create({
        userId: user._id,
        balance: user.role === 'admin' ? 100000 : 1000,
        currency: 'INR'
      });
    }

    // 5. Create Vehicles for drivers
    console.log('Creating Vehicles...');
    const vehicle1 = await Vehicle.create({
      driverId: drivers[0]._id,
      vehicleNumber: 'TS09AB1234',
      vehicleType: 'car',
      vehicleModel: 'Maruti Dzire',
      color: 'Silver',
      year: 2022,
      rcStatus: 'VERIFIED',
      insuranceStatus: 'VALID'
    });

    const vehicle2 = await Vehicle.create({
      driverId: drivers[1]._id,
      vehicleNumber: 'KA01XY5678',
      vehicleType: 'car',
      vehicleModel: 'Hyundai Verna',
      color: 'Black',
      year: 2021,
      rcStatus: 'VERIFIED',
      insuranceStatus: 'VALID'
    });

    // 6. Create Documents for drivers
    console.log('Creating Documents...');
    await Document.insertMany([
      {
        driverId: drivers[0]._id,
        type: 'DRIVING_LICENSE',
        fileUrl: 'https://example.com/dl1.jpg',
        status: 'VERIFIED'
      },
      {
        driverId: drivers[1]._id,
        type: 'DRIVING_LICENSE',
        fileUrl: 'https://example.com/dl2.jpg',
        status: 'VERIFIED'
      }
    ]);

    // 7. Create a Sample Trip
    console.log('Creating Sample Trip...');
    const trip = await Trip.create({
      riderId: riders[0]._id,
      driverId: drivers[0]._id,
      vehicleId: vehicle1._id,
      pickup: { lat: 17.3850, lng: 78.4867, address: 'Hyderabad Central' },
      dropoff: { lat: 17.4411, lng: 78.3911, address: 'HITEC City' },
      status: 'COMPLETED',
      otp: '4321',
      fareDetails: {
        baseFare: 50,
        distanceFare: 200,
        timeFare: 30,
        surgeMultiplier: 1.2,
        total: 336 // (50+200+30) * 1.2
      },
      distance: 12.5,
      duration: 35,
      idempotencyKey: 'trip-initial-seed-1',
      requestedAt: new Date(Date.now() - 3600000),
      acceptedAt: new Date(Date.now() - 3500000),
      startedAt: new Date(Date.now() - 3000000),
      completedAt: new Date(Date.now() - 1000000)
    });

    // 8. Create Transaction and Rating for the trip
    console.log('Creating Transaction and Rating...');
    await Transaction.create({
      userId: riders[0]._id,
      tripId: trip._id,
      amount: 336,
      type: 'DEBIT',
      description: 'Ride Payment for HITEC City',
      balanceBefore: 1000,
      balanceAfter: 664,
      status: 'SUCCESS',
      referenceId: 'ref-initial-seed-1'
    });

    await Rating.create({
      tripId: trip._id,
      driverId: drivers[0]._id,
      riderId: riders[0]._id,
      driverRating: 5,
      riderComment: 'Excellent service!'
    });

    console.log('Seeding completed successfully!');
  } catch (error: any) {
    console.error('Seeding failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedDDrive();
