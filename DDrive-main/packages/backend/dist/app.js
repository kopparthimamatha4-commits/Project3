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
const bookingRoutes_1 = __importDefault(require("./routes/bookingRoutes"));
const driverRoutes_1 = __importDefault(require("./routes/driverRoutes"));
const couponRoutes_1 = __importDefault(require("./routes/couponRoutes"));
const quoteRoutes_1 = __importDefault(require("./routes/quoteRoutes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/uploads', express_1.default.static('uploads'));
// API Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/users', userRoutes_1.default);
app.use('/api/trips', tripRoutes_1.default);
app.use('/api/data', dataRoutes_1.default);
app.use('/api/vehicles', vehicleRoutes_1.default);
app.use('/api/wallet', walletRoutes_1.default);
app.use('/api/settings', settingsRoutes_1.default);
app.use('/api/bookings', bookingRoutes_1.default);
app.use('/api/drivers', driverRoutes_1.default);
app.use('/api/coupons', couponRoutes_1.default);
app.use('/api/quotes', quoteRoutes_1.default);
app.get('/', (req, res) => {
    res.send('D-Drive API is running');
});
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
exports.default = app;
