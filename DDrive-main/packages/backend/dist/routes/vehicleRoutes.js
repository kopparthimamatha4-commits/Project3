"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const vehicleController_1 = require("../controllers/vehicleController");
const router = express_1.default.Router();
// Multer configuration for file uploads
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/vehicles');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path_1.default.extname(file.originalname));
    }
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path_1.default.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        if (extname && mimetype) {
            return cb(null, true);
        }
        else {
            cb(new Error('Only images (JPEG, PNG) and PDF files are allowed!'));
        }
    }
});
// Routes
router.get('/user/:userId', vehicleController_1.getUserVehicles);
router.get('/:vehicleId', vehicleController_1.getVehicleById);
router.post('/', vehicleController_1.addVehicle);
router.put('/:vehicleId', vehicleController_1.updateVehicle);
router.delete('/:vehicleId', vehicleController_1.deleteVehicle);
router.post('/upload', upload.single('document'), vehicleController_1.uploadVehicleDocument);
exports.default = router;
