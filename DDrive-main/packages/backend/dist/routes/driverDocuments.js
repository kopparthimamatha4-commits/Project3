"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const multer_1 = __importDefault(require("multer"));
const router = (0, express_1.Router)();
// Configure multer for file uploads
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path_1.default.join(__dirname, '../../uploads/documents');
        if (!fs_1.default.existsSync(uploadDir)) {
            fs_1.default.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path_1.default.extname(file.originalname));
    }
});
const upload = (0, multer_1.default)({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|pdf/;
        const extname = allowedTypes.test(path_1.default.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        if (mimetype && extname) {
            return cb(null, true);
        }
        else {
            cb(new Error('Only JPG, PNG, and PDF files are allowed'));
        }
    }
});
// Get driver documents
router.get('/documents/:driverId', (req, res) => {
    try {
        const dataPath = path_1.default.join(__dirname, '../../data/driverDocuments.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        res.json({
            success: true,
            data: data
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch driver documents'
        });
    }
});
// Get verification status
router.get('/verification-status/:driverId', (req, res) => {
    try {
        const dataPath = path_1.default.join(__dirname, '../../data/driverDocuments.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        res.json({
            success: true,
            data: {
                verificationStatus: data.verificationStatus,
                canAcceptRides: data.canAcceptRides,
                verificationChecklist: data.verificationChecklist,
                pendingDocuments: data.pendingDocuments,
                expiringDocuments: data.expiringDocuments
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch verification status'
        });
    }
});
// Upload document
router.post('/documents/upload', upload.single('document'), (req, res) => {
    try {
        const { driverId, documentType, side } = req.body;
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }
        const dataPath = path_1.default.join(__dirname, '../../data/driverDocuments.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update document data
        const uploadData = {
            uploaded: true,
            fileName: req.file.filename,
            uploadedAt: new Date().toISOString(),
            status: 'pending',
            rejectionReason: null
        };
        // Update based on document type
        if (documentType === 'aadhaar' || documentType === 'drivingLicense') {
            data.documents[documentType][side] = uploadData;
            data.documents[documentType].overallStatus = 'pending';
        }
        else if (documentType === 'pan') {
            data.documents.pan.front = uploadData;
            data.documents.pan.overallStatus = 'pending';
        }
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            message: 'Document uploaded successfully',
            data: {
                fileName: req.file.filename,
                status: 'pending'
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to upload document'
        });
    }
});
// Update document status (Admin only)
router.put('/documents/verify', (req, res) => {
    try {
        const { driverId, documentType, side, status, rejectionReason } = req.body;
        const dataPath = path_1.default.join(__dirname, '../../data/driverDocuments.json');
        const data = JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        // Update document status
        if (documentType === 'aadhaar' || documentType === 'drivingLicense') {
            data.documents[documentType][side].status = status;
            data.documents[documentType][side].rejectionReason = rejectionReason;
            // Check if both sides are verified
            if (data.documents[documentType].front.status === 'verified' &&
                data.documents[documentType].back.status === 'verified') {
                data.documents[documentType].overallStatus = 'verified';
            }
        }
        else if (documentType === 'pan') {
            data.documents.pan.front.status = status;
            data.documents.pan.front.rejectionReason = rejectionReason;
            data.documents.pan.overallStatus = status;
        }
        // Update verification checklist
        data.verificationChecklist.aadhaarVerified = data.documents.aadhaar.overallStatus === 'verified';
        data.verificationChecklist.panVerified = data.documents.pan.overallStatus === 'verified';
        data.verificationChecklist.licenseVerified = data.documents.drivingLicense.overallStatus === 'verified';
        data.verificationChecklist.allDocumentsVerified =
            data.verificationChecklist.aadhaarVerified &&
                data.verificationChecklist.panVerified &&
                data.verificationChecklist.licenseVerified;
        data.canAcceptRides = data.verificationChecklist.allDocumentsVerified;
        data.verificationStatus = data.canAcceptRides ? 'complete' : 'incomplete';
        // Save updated data
        fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({
            success: true,
            message: 'Document status updated',
            data: data
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update document status'
        });
    }
});
exports.default = router;
