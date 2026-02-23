import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { User, Vehicle, RiderProfile } from '../models';

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/DDriveDatabase';

async function run() {
    await mongoose.connect(MONGODB_URI);
    const riders = await User.find({ role: 'RIDER' });
    console.log(`Found ${riders.length} riders.`);

    for (const rider of riders) {
        console.log(`\nProcessing Rider: ${rider.name} (${rider._id})`);

        // Ensure RiderProfile exists
        let profile = await RiderProfile.findOne({ userId: rider._id });
        if (!profile) {
            profile = await RiderProfile.create({
                userId: rider._id,
                name: rider.name,
                vehicles: [],
                savedLocations: []
            });
            console.log(`- Created profile for ${rider.name}`);
        }

        const vehicleCount = await Vehicle.countDocuments({ riderId: rider._id });
        if (vehicleCount < 2) {
            console.log(`- Adding 2 vehicles for ${rider.name}`);

            const v1 = await Vehicle.create({
                driverId: rider._id,
                riderId: rider._id,
                vehicleNumber: `TS-09-${rider.name === 'Rajesh Kumar' ? 'AB' : 'CD'}-1234`,
                vehicleType: 'CAR',
                vehicleModel: rider.name === 'Rajesh Kumar' ? 'Honda City' : 'Hyundai Verna',
                color: 'Silver',
                year: 2022,
                transmission: 'automatic',
                category: 'sedan',
                rcStatus: 'VERIFIED'
            });

            const v2 = await Vehicle.create({
                driverId: rider._id,
                riderId: rider._id,
                vehicleNumber: `TS-08-${rider.name === 'Rajesh Kumar' ? 'RE' : 'YM'}-5678`,
                vehicleType: 'BIKE',
                vehicleModel: rider.name === 'Rajesh Kumar' ? 'Royal Enfield Classic 350' : 'Yamaha MT-15',
                color: 'Black',
                year: 2021,
                transmission: 'manual',
                category: 'bike',
                rcStatus: 'VERIFIED'
            });

            await RiderProfile.findOneAndUpdate(
                { userId: rider._id },
                { $set: { vehicles: [v1._id, v2._id] } }
            );
            console.log(`- Vehicles added and profile updated.`);
        } else {
            console.log(`- Rider already has ${vehicleCount} vehicles.`);
        }
    }

    await mongoose.disconnect();
}

run().catch(console.error);
