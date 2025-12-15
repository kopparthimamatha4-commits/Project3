import express from 'express';
import multer from 'multer';
import path from 'path';
import { getUserVehicles, getVehicleById, addVehicle, updateVehicle, deleteVehicle, uploadVehicleDocument } from '../controllers/vehicleController';

const router = express.Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/vehicles');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error('Only images (JPEG, PNG) and PDF files are allowed!'));
        }
    }
});

// Routes
router.get('/user/:userId', getUserVehicles);
router.get('/:vehicleId', getVehicleById);
router.post('/', addVehicle);
router.put('/:vehicleId', updateVehicle);
router.delete('/:vehicleId', deleteVehicle);
router.post('/upload', upload.single('document'), uploadVehicleDocument);

export default router;
