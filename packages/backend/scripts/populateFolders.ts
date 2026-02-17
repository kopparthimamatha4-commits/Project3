
import mongoose from 'mongoose';
import User from '../src/models/User';
import Vehicle from '../src/models/Vehicle';
import { getStructuredPath, uploadToCloudinary } from '../src/utils/cloudinaryUtils';
import dotenv from 'dotenv';
import path from 'path';
import axios from 'axios';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/deepvibe_ddrive';

async function getBufferFromUrl(url: string): Promise<Buffer> {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    return Buffer.from(response.data);
}

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=256&h=256&fit=crop';

async function populate() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const buffer = await getBufferFromUrl(PLACEHOLDER_IMG);

        // Find the 4 dummy users
        const emails = [
            'rajesh.kumar@example.com',
            'priya.sharma@example.com',
            'vikram.singh@example.com',
            'amit.patel@example.com'
        ];

        const users = await User.find({ email: { $in: emails } });
        console.log(`Found ${users.length} users to populate.`);

        for (const user of users) {
            console.log(`\nPopulating folders for: ${user.name} (${user.role})`);

            // 1. Profile folder
            const profilePath = getStructuredPath({ name: user.name, role: user.role }, 'profile');
            await uploadToCloudinary(buffer, profilePath, { public_id: 'placeholder_init' });
            console.log(`  Created: ${profilePath}`);

            // 2. Role specific kyc/docs
            const kycPath = getStructuredPath({ name: user.name, role: user.role }, 'kyc');
            await uploadToCloudinary(buffer, kycPath, { public_id: 'placeholder_init' });
            console.log(`  Created: ${kycPath}`);

            if (user.role === 'driver') {
                const licensePath = getStructuredPath({ name: user.name, role: user.role }, 'license');
                await uploadToCloudinary(buffer, licensePath, { public_id: 'placeholder_init' });
                console.log(`  Created: ${licensePath}`);

                const pccPath = getStructuredPath({ name: user.name, role: user.role }, 'police_clearance');
                await uploadToCloudinary(buffer, pccPath, { public_id: 'placeholder_init' });
                console.log(`  Created: ${pccPath}`);

                const bankPath = getStructuredPath({ name: user.name, role: user.role }, 'bank');
                await uploadToCloudinary(buffer, bankPath, { public_id: 'placeholder_init' });
                console.log(`  Created: ${bankPath}`);
            }

            if (user.role === 'rider') {
                // Get vehicles for this rider
                const vehicles = await Vehicle.find({ riderId: user._id });
                for (const vehicle of vehicles) {
                    const vehPath = getStructuredPath({ name: user.name, role: user.role }, 'vehicles', vehicle.vehicleModel);
                    await uploadToCloudinary(buffer, vehPath, { public_id: 'placeholder_init' });
                    console.log(`  Created: ${vehPath}`);
                }
            }
        }

        console.log('\nPopulate completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Populate failed:', error);
        process.exit(1);
    }
}

populate();
