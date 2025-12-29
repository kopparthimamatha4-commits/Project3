"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const tripRoutes_1 = __importDefault(require("./routes/tripRoutes"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const dataRoutes_1 = __importDefault(require("./routes/dataRoutes"));
const vehicleRoutes_1 = __importDefault(require("./routes/vehicleRoutes"));
const walletRoutes_1 = __importDefault(require("./routes/walletRoutes"));
const settingsRoutes_1 = __importDefault(require("./routes/settingsRoutes"));
const rider_routes_1 = __importDefault(require("./routes/rider.routes"));
const driver_routes_1 = __importDefault(require("./routes/driver.routes"));
const driverProfile_1 = __importDefault(require("./routes/driverProfile"));
const driverDocuments_1 = __importDefault(require("./routes/driverDocuments"));
const notifications_1 = __importDefault(require("./routes/notifications"));
const admin_routes_1 = __importDefault(require("./routes/admin.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/uploads', express_1.default.static('uploads'));
// Request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
app.get('/', (req, res) => {
    res.send('D-Drive API is running');
});
// API Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/users', userRoutes_1.default);
app.use('/api/trips', tripRoutes_1.default);
app.use('/api/data', dataRoutes_1.default);
app.use('/api/vehicles', vehicleRoutes_1.default);
app.use('/api/wallet', walletRoutes_1.default);
app.use('/api/settings', settingsRoutes_1.default);
app.use('/api/rider', rider_routes_1.default);
app.use('/api/drivers', driver_routes_1.default);
app.use('/api/driver', driverProfile_1.default);
app.use('/api/driver', driverDocuments_1.default);
app.use('/api/driver', notifications_1.default);
app.use('/api/admin', admin_routes_1.default);
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Global Error Handler
app.use((err, req, res, next) => {
    console.error('❌ Global Error Handler:', err);
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
});
exports.default = app;
