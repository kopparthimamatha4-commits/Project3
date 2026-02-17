
import mongoose from 'mongoose';
import User from '../src/models/User';
import RiderProfile from '../src/models/RiderProfile';
import Vehicle from '../src/models/Vehicle';
import Document from '../src/models/Document';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI;

async function checkData() {
    try {
        if (!MONGO_URI) throw new Error('MONGO_URI not found');
        await mongoose.connect(MONGO_URI);
        console.log('--- DB Check ---');

        const rajesh = await User.findOne({ name: 'Rajesh Kumar' });
        if (!rajesh) {
            console.log('Rajesh not found');
        } else {
            console.log('User:', rajesh.name, rajesh._id);
            const profile = await RiderProfile.findOne({ userId: rajesh._id });
            console.log('Profile Img:', profile?.profileImage);

            const vehicles = await Vehicle.find({ riderId: rajesh._id }).populate('documents');
            console.log('Vehicles Found:', vehicles.length);
            for (const v of vehicles) {
                console.log(`- ${v.make} ${v.vehicleModel}: ${v.documents.length} docs`);
                if (v.documents.length > 0) {
                    console.log(`  URL: ${(v.documents[0] as any).url}`);
                }
            }
        }

        console.log('--- End ---');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

checkData();
