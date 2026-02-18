import mongoose from 'mongoose';
import Vehicle from '../src/models/Vehicle';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/deepvibe';
    await mongoose.connect(uri);
    const vehicles = await Vehicle.find({}).limit(10).lean();
    console.log('=== VEHICLES IN DB ===');
    vehicles.forEach((v: any) => {
        console.log(`ID: ${v._id} | Model: ${v.vehicleModel} | Image: ${v.image || '(none)'} | RiderId: ${v.riderId}`);
    });
    console.log(`Total: ${vehicles.length}`);
    process.exit(0);
}
main().catch(e => { console.error(e); process.exit(1); });
