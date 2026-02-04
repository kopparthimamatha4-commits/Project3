
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Fix env path
dotenv.config({ path: path.join(__dirname, '../.env') });

// Configure directly to ensure it works even if config file has issues
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const PUBLIC_DIR = path.join(__dirname, '../../frontend/public');

const uploadAssets = async () => {
    try {
        if (!process.env.CLOUDINARY_CLOUD_NAME) {
            throw new Error('❌ CLOUDINARY credentials missing in .env');
        }

        console.log(`📂 Scanning directory: ${PUBLIC_DIR}`);

        if (!fs.existsSync(PUBLIC_DIR)) {
            throw new Error('Public directory not found');
        }

        const files = fs.readdirSync(PUBLIC_DIR).filter(file => {
            return ['.png', '.jpg', '.jpeg', '.svg', '.gif', '.webp'].includes(path.extname(file).toLowerCase());
        });

        console.log(`🚀 Found ${files.length} assets to upload...`);

        const results = [];

        for (const file of files) {
            const filePath = path.join(PUBLIC_DIR, file);
            console.log(`📤 Uploading: ${file}...`);

            try {
                const result = await cloudinary.uploader.upload(filePath, {
                    folder: 'ddrive_assets',
                    public_id: path.parse(file).name,
                    resource_type: 'auto' // Auto-detect image/video (gifs)
                });

                results.push({ file, url: result.secure_url });
                console.log(`✅ Uploaded: ${result.secure_url}`);
            } catch (err: any) {
                console.error(`❌ Failed ${file}: ${err.message}`);
            }
        }

        console.log('\n✨ UPLOAD SUMMARY ✨');
        console.table(results);

        // Optionally write to a JSON file for easy copy-paste
        fs.writeFileSync(
            path.join(__dirname, 'asset-map.json'),
            JSON.stringify(results, null, 2)
        );
        console.log(`📝 Asset map saved to ${path.join(__dirname, 'asset-map.json')}`);

    } catch (error: any) {
        console.error('Fatal Error:', error.message);
    }
};

uploadAssets();
