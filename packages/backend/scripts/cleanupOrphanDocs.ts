
import mongoose from 'mongoose';
import Vehicle from '../src/models/Vehicle';
import Document from '../src/models/Document';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI;

async function cleanup() {
    try {
        if (!MONGO_URI) throw new Error('MONGO_URI not found');
        await mongoose.connect(MONGO_URI);
        console.log('Connected to DB for cleanup');

        const vehicles = await Vehicle.find({});
        console.log(`Checking ${vehicles.length} vehicles...`);

        for (const v of vehicles) {
            const validDocIds = [];
            let changed = false;

            for (const docId of v.documents) {
                const doc = await Document.findById(docId);
                if (doc) {
                    validDocIds.push(docId);
                } else {
                    console.log(`Removing orphan doc ${docId} from vehicle ${v.vehicleModel}`);
                    changed = true;
                }
            }

            if (changed) {
                v.documents = validDocIds;
                await v.save();
                console.log(`Updated vehicle ${v.vehicleModel}`);
            }
        }

        console.log('Cleanup complete!');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

cleanup();
