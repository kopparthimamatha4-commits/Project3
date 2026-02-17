
import mongoose from 'mongoose';
import Vehicle from '../src/models/Vehicle';
import Document from '../src/models/Document';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI;

async function clearDocs() {
    try {
        if (!MONGO_URI) throw new Error('MONGO_URI not found');
        await mongoose.connect(MONGO_URI);

        console.log('Clearing all vehicle documents...');

        // Remove documents from database that are of type 'OTHER' for vehicles
        await Document.deleteMany({ ownerType: 'vehicle', type: 'OTHER' });

        // Clear documents array in vehicles
        await Vehicle.updateMany({}, { $set: { documents: [] } });

        console.log('Cleared!');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

clearDocs();
