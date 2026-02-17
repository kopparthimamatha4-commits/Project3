
import mongoose from 'mongoose';
import User from '../src/models/User';
import RiderProfile from '../src/models/RiderProfile';
import Vehicle from '../src/models/Vehicle';
import Document from '../src/models/Document';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI;

async function verify() {
    try {
        if (!MONGO_URI) throw new Error('MONGO_URI not found');
        await mongoose.connect(MONGO_URI);

        const user = await User.findOne({ email: 'priya.sharma@example.com' });
        if (!user) {
            console.log('Priya not found');
            process.exit(1);
        }

        console.log('User found:', user.name);

        const vehicles = await Vehicle.find({ riderId: user._id });
        console.log('Vehicles:', vehicles.length);

        for (const v of vehicles) {
            console.log(`- ${v.make} ${v.vehicleModel} (${v.plateNumber})`);
            console.log(`  Doc IDs: ${v.documents}`);
        }

        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

verify();
