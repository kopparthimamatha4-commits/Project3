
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

const MONGO_URI = process.env.MONGO_URI;

async function uploadLocalFile(filePath: string, user: { name: string; role: string }, type: any, subType?: string) {
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        return null;
    }
    const buffer = fs.readFileSync(filePath);
    const folder = getStructuredPath(user, type, subType);
    const fileName = path.basename(filePath, path.extname(filePath));

    console.log(`Uploading ${fileName} to ${folder}...`);
    try {
        const result = await uploadToCloudinary(buffer, folder, {
            public_id: `${fileName.replace(/[^a-z0-9]/gi, '_')}_${Date.now()}`
        });
        return result.secure_url;
    } catch (err) {
        console.error(`Upload failed for ${fileName}:`, err);
        return null;
    }
}

async function updateManualImages() {
    try {
        if (!MONGO_URI) throw new Error('MONGO_URI not found in .env');
        await mongoose.connect(MONGO_URI);
        console.log('Connected to Remote MongoDB');

        const baseDir = path.join(__dirname, '../uploads');

        const usersToUpdate = [
            { email: 'rajesh.kumar@example.com', name: 'Rajesh Kumar', role: 'rider' },
            { email: 'priya.sharma@example.com', name: 'Priya Sharma', role: 'rider' },
            { email: 'vikram.singh@example.com', name: 'Vikram Singh', role: 'driver' },
            { email: 'amit.patel@example.com', name: 'Amit Patel', role: 'driver' }
        ];

        for (const userData of usersToUpdate) {
            const user = await User.findOne({ $or: [{ email: userData.email }, { name: userData.name }] });
            if (!user) {
                console.warn(`User not found: ${userData.name}`);
                continue;
            }

            console.log(`Processing user: ${user.name} (${user.role})`);

            // Profile Picture
            const profilePicFile = path.join(baseDir, `${user.name.replace(' ', '')}ProfilePic.png`);
            // Special case for Priya (case sensitivity in filename)
            const priyaPic = path.join(baseDir, 'priyaSharmaProfilePic.png');
            const picToUse = (user.name === 'Priya Sharma' && fs.existsSync(priyaPic)) ? priyaPic : profilePicFile;

            const profileUrl = await uploadLocalFile(picToUse, { name: user.name, role: user.role as any }, 'profile');
            if (profileUrl) {
                if (user.role === 'rider') {
                    await RiderProfile.findOneAndUpdate({ userId: user._id }, { profileImage: profileUrl });
                } else if (user.role === 'driver') {
                    await DriverProfile.findOneAndUpdate({ userId: user._id }, { profileImage: profileUrl });
                }
                console.log(`Updated ${user.name} Profile Pic: ${profileUrl}`);
            }

            // Vehicles for Riders
            if (user.role === 'rider') {
                const vehicles = await Vehicle.find({ riderId: user._id });
                for (const veh of vehicles) {
                    // Try multiple possible filenames
                    const possibleFilenames = [
                        `${veh.make} ${veh.vehicleModel}-${user.name.replace(' ', '')}.png`,
                        `${veh.vehicleModel}-${user.name.replace(' ', '')}.png`
                    ];

                    let vehFile = '';
                    for (const fname of possibleFilenames) {
                        const trialPath = path.join(baseDir, fname);
                        if (fs.existsSync(trialPath)) {
                            vehFile = trialPath;
                            break;
                        }
                    }

                    if (vehFile) {
                        const vehUrl = await uploadLocalFile(vehFile, { name: user.name, role: 'rider' }, 'vehicles', veh.vehicleModel);
                        if (vehUrl) {
                            const doc = await Document.create({
                                ownerType: 'vehicle',
                                ownerId: veh._id,
                                type: 'OTHER',
                                url: vehUrl,
                                status: 'verified'
                            });
                            await Vehicle.findByIdAndUpdate(veh._id, { $addToSet: { documents: doc._id } });
                            console.log(`Updated ${veh.vehicleModel} Pic for ${user.name}: ${vehUrl}`);
                        }
                    } else {
                        console.warn(`Vehicle image not found for ${veh.make} ${veh.vehicleModel}. Tried: ${possibleFilenames.join(', ')}`);
                    }
                }
            }
        }

        console.log('\nRemote image update completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Update failed:', error);
        process.exit(1);
    }
}

updateManualImages();
