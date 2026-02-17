
import mongoose from 'mongoose';
import User from '../src/models/User';
import RiderProfile from '../src/models/RiderProfile';
import DriverProfile from '../src/models/DriverProfile';
import Vehicle from '../src/models/Vehicle';
import Document from '../src/models/Document';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI;

async function verifyAll() {
    try {
        if (!MONGO_URI) throw new Error('MONGO_URI not found');
        await mongoose.connect(MONGO_URI);

        const emails = [
            'rajesh.kumar@example.com',
            'priya.sharma@example.com',
            'vikram.singh@example.com',
            'amit.patel@example.com'
        ];

        console.log('--- 🛡️ Final Remote Asset Verification ---');

        const users = await User.find({ email: { $in: emails } });

        for (const u of users) {
            console.log(`\n👤 User: ${u.name} [${u.role.toUpperCase()}]`);

            let profilePic = '';
            if (u.role === 'rider') {
                const profile = await RiderProfile.findOne({ userId: u._id });
                profilePic = profile?.profileImage || '❌ MISSING';

                const vehicles = await Vehicle.find({ riderId: u._id });
                console.log(`   🏠 Profile Pic: ${profilePic}`);
                console.log(`   🚗 Vehicles (${vehicles.length}):`);
                for (const v of vehicles) {
                    const docId = v.documents && v.documents.length > 0 ? v.documents[0] : 'NONE';
                    console.log(`      - ${v.make} ${v.vehicleModel}: DocID ${docId}`);
                }
            } else {
                const profile = await DriverProfile.findOne({ userId: u._id });
                profilePic = profile?.profileImage || '❌ MISSING';
                console.log(`   🏠 Profile Pic: ${profilePic}`);
            }
        }

        console.log('\n--- ✅ Verification Complete ---');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

verifyAll();
