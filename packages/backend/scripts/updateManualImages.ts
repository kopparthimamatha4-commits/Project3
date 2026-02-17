
import mongoose from 'mongoose';
import User from '../src/models/User';
import RiderProfile from '../src/models/RiderProfile';
import DriverProfile from '../src/models/DriverProfile';
import Vehicle from '../src/models/Vehicle';
import Document from '../src/models/Document';
import { getStructuredPath, uploadToCloudinary } from '../src/utils/cloudinaryUtils';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/deepvibe_ddrive';

async function uploadLocalFile(filePath: string, user: { name: string; role: string }, type: any, subType?: string) {
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        return null;
    }
    const buffer = fs.readFileSync(filePath);
    const folder = getStructuredPath(user, type, subType);
    const fileName = path.basename(filePath, path.extname(filePath));

    console.log(`Uploading ${fileName} to ${folder}...`);
    const result = await uploadToCloudinary(buffer, folder, {
        public_id: `${fileName.replace(/[^a-z0-9]/gi, '_')}_${Date.now()}`
    });
    return result.secure_url;
}

async function updateManualImages() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const baseDir = path.join(__dirname, '../uploads');

        // 1. Rajesh Kumar (Rider)
        const rajesh = await User.findOne({ email: 'rajesh.kumar@example.com' });
        if (rajesh) {
            const profileUrl = await uploadLocalFile(path.join(baseDir, 'RajeshKumarProfilePic.png'), { name: rajesh.name, role: 'rider' }, 'profile');
            if (profileUrl) {
                await RiderProfile.findOneAndUpdate({ userId: rajesh._id }, { profileImage: profileUrl });
                console.log(`Updated Rajesh Profile Pic: ${profileUrl}`);
            }

            // Vehicles
            const hCity = await Vehicle.findOne({ riderId: rajesh._id, vehicleModel: /City/i });
            if (hCity) {
                const vehUrl = await uploadLocalFile(path.join(baseDir, 'Honda City-RajeshKumar.png'), { name: rajesh.name, role: 'rider' }, 'vehicles', hCity.vehicleModel);
                if (vehUrl) {
                    const doc = await Document.create({ ownerType: 'vehicle', ownerId: hCity._id, type: 'OTHER', url: vehUrl, status: 'verified' });
                    await Vehicle.findByIdAndUpdate(hCity._id, { $addToSet: { documents: doc._id } });
                    console.log(`Updated Honda City Pic: ${vehUrl}`);
                }
            }

            const swift = await Vehicle.findOne({ riderId: rajesh._id, vehicleModel: /Swift/i });
            if (swift) {
                const vehUrl = await uploadLocalFile(path.join(baseDir, 'Maruti Swift-RajeshKumar.png'), { name: rajesh.name, role: 'rider' }, 'vehicles', swift.vehicleModel);
                if (vehUrl) {
                    const doc = await Document.create({ ownerType: 'vehicle', ownerId: swift._id, type: 'OTHER', url: vehUrl, status: 'verified' });
                    await Vehicle.findByIdAndUpdate(swift._id, { $addToSet: { documents: doc._id } });
                    console.log(`Updated Swift Pic: ${vehUrl}`);
                }
            }
        }

        // 2. Priya Sharma (Rider)
        const priya = await User.findOne({ email: 'priya.sharma@example.com' });
        if (priya) {
            const profileUrl = await uploadLocalFile(path.join(baseDir, 'priyaSharmaProfilePic.png'), { name: priya.name, role: 'rider' }, 'profile');
            if (profileUrl) {
                await RiderProfile.findOneAndUpdate({ userId: priya._id }, { profileImage: profileUrl });
                console.log(`Updated Priya Profile Pic: ${profileUrl}`);
            }

            // Vehicles
            const verna = await Vehicle.findOne({ riderId: priya._id, vehicleModel: /Verna/i });
            if (verna) {
                const vehUrl = await uploadLocalFile(path.join(baseDir, 'Hyundai Verna-PriyaSharma.png'), { name: priya.name, role: 'rider' }, 'vehicles', verna.vehicleModel);
                if (vehUrl) {
                    const doc = await Document.create({ ownerType: 'vehicle', ownerId: verna._id, type: 'OTHER', url: vehUrl, status: 'verified' });
                    await Vehicle.findByIdAndUpdate(verna._id, { $addToSet: { documents: doc._id } });
                    console.log(`Updated Verna Pic: ${vehUrl}`);
                }
            }

            const nexon = await Vehicle.findOne({ riderId: priya._id, vehicleModel: /Nexon/i });
            if (nexon) {
                const vehUrl = await uploadLocalFile(path.join(baseDir, 'Tata Nexon-PriyaSharma.png'), { name: priya.name, role: 'rider' }, 'vehicles', nexon.vehicleModel);
                if (vehUrl) {
                    const doc = await Document.create({ ownerType: 'vehicle', ownerId: nexon._id, type: 'OTHER', url: vehUrl, status: 'verified' });
                    await Vehicle.findByIdAndUpdate(nexon._id, { $addToSet: { documents: doc._id } });
                    console.log(`Updated Nexon Pic: ${vehUrl}`);
                }
            }
        }

        // 3. Vikram Singh (Driver)
        const vikram = await User.findOne({ email: 'vikram.singh@example.com' });
        if (vikram) {
            const profileUrl = await uploadLocalFile(path.join(baseDir, 'VikramSinghProfilePic.png'), { name: vikram.name, role: 'driver' }, 'profile');
            if (profileUrl) {
                await DriverProfile.findOneAndUpdate({ userId: vikram._id }, { profileImage: profileUrl });
                console.log(`Updated Vikram Profile Pic: ${profileUrl}`);
            }
        }

        // 4. Amit Patel (Driver)
        const amit = await User.findOne({ email: 'amit.patel@example.com' });
        if (amit) {
            const profileUrl = await uploadLocalFile(path.join(baseDir, 'AmitPatelProfilePic.png'), { name: amit.name, role: 'driver' }, 'profile');
            if (profileUrl) {
                await DriverProfile.findOneAndUpdate({ userId: amit._id }, { profileImage: profileUrl });
                console.log(`Updated Amit Profile Pic: ${profileUrl}`);
            }
        }

        console.log('\nManual image update completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Update failed:', error);
        process.exit(1);
    }
}

updateManualImages();
