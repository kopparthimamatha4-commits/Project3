import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';
import Trip from './models/Trip';
import Vehicle from './models/Vehicle';
import Wallet from './models/Wallet';
import Transaction from './models/Transaction';
import Rating from './models/Rating';
import Document from './models/Document';

dotenv.config();

const verifyModels = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI not found in environment');
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoUri);
    console.log('Connected successfully.');

    // Just creating instances to verify schemas
    const testUser = new User({
      name: 'Test User',
      email: `test-${Date.now()}@example.com`,
      phone: `+91${Math.floor(Math.random() * 1000000000)}`,
      passwordHash: 'hashedpassword',
      role: 'rider',
      status: 'ACTIVE',
      verificationStatus: 'VERIFIED'
    });
    await testUser.save();
    console.log('User model verified.');

    const testVehicle = new Vehicle({
      driverId: testUser._id,
      vehicleNumber: `TS09AB${Math.floor(Math.random() * 10000)}`,
      vehicleType: 'car',
      vehicleModel: 'Test Model',
      color: 'White',
      year: 2023,
      rcStatus: 'VERIFIED',
      insuranceStatus: 'VALID'
    });
    await testVehicle.save();
    console.log('Vehicle model verified.');

    const testTrip = new Trip({
      riderId: testUser._id,
      status: 'REQUESTED',
      otp: '1234',
      pickup: { lat: 0, lng: 0, address: 'Test Pickup' },
      dropoff: { lat: 1, lng: 1, address: 'Test Dropoff' },
      fareDetails: { baseFare: 50, distanceFare: 50, timeFare: 0, surgeMultiplier: 1, total: 100 },
      distance: 10,
      duration: 15,
      idempotencyKey: `trip-${Date.now()}`,
      requestedAt: new Date()
    });
    await testTrip.save();
    console.log('Trip model verified.');

    const testWallet = new Wallet({
      userId: testUser._id,
      balance: 1000
    });
    await testWallet.save();
    console.log('Wallet model verified.');

    const testTransaction = new Transaction({
      userId: testUser._id,
      tripId: testTrip._id,
      amount: 100,
      type: 'DEBIT',
      description: 'Test Transaction',
      balanceBefore: 1000,
      balanceAfter: 900,
      status: 'SUCCESS',
      referenceId: `ref-${Date.now()}`
    });
    await testTransaction.save();
    console.log('Transaction model verified.');

    const testRating = new Rating({
      tripId: testTrip._id,
      driverId: testUser._id,
      riderId: testUser._id,
      driverRating: 5
    });
    await testRating.save();
    console.log('Rating model verified.');

    const testDoc = new Document({
      driverId: testUser._id,
      type: 'DRIVING_LICENSE',
      fileUrl: 'http://example.com/doc.jpg',
      status: 'VERIFIED'
    });
    await testDoc.save();
    console.log('Document model verified.');

    console.log('All models verified successfully!');

    // Cleanup
    await User.deleteOne({ _id: testUser._id });
    await Vehicle.deleteOne({ _id: testVehicle._id });
    await Trip.deleteOne({ _id: testTrip._id });
    await Wallet.deleteOne({ _id: testWallet._id });
    await Transaction.deleteOne({ _id: testTransaction._id });
    await Rating.deleteOne({ _id: testRating._id });
    await Document.deleteOne({ _id: testDoc._id });
    console.log('Test data cleaned up.');

  } catch (error: any) {
    console.error('Model verification failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

verifyModels();
