import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { User, Vehicle, RiderProfile } from '../models';

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/DDriveDatabase';

async function run() {
    await mongoose.connect(MONGODB_URI);
    const riders = await User.find({ role: 'rider' });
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
                riderId: rider._id,
                make: rider.name === 'Rajesh Kumar' ? 'Honda' : 'Hyundai',
                vehicleModel: rider.name === 'Rajesh Kumar' ? 'City' : 'Verna',
                plateNumber: `TS-09-${rider.name === 'Rajesh Kumar' ? 'AB' : 'CD'}-1234`,
                transmission: 'automatic',
                fuelType: 'petrol',
                category: 'sedan',
                color: 'Silver',
                type: '4w',
                isVerified: true
            });

            const v2 = await Vehicle.create({
                riderId: rider._id,
                make: rider.name === 'Rajesh Kumar' ? 'Royal Enfield' : 'Yamaha',
                vehicleModel: rider.name === 'Rajesh Kumar' ? 'Classic 350' : 'MT-15',
                plateNumber: `TS-08-${rider.name === 'Rajesh Kumar' ? 'RE' : 'YM'}-5678`,
                transmission: 'manual',
                fuelType: 'petrol',
                category: 'hatchback',
                color: 'Black',
                type: '2w',
                isVerified: true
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
