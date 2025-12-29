"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDriverStatus = exports.updateDriverStatus = exports.getTripHistory = void 0;
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
// Helper to read/write JSON data
const getDataPath = (filename) => path_1.default.join(__dirname, '../data', filename);
const readData = (filename) => {
    const dataPath = getDataPath(filename);
    if (fs_1.default.existsSync(dataPath)) {
        try {
            return JSON.parse(fs_1.default.readFileSync(dataPath, 'utf-8'));
        }
        catch (e) {
            console.error(`Error parsing ${filename}:`, e);
            return null;
        }
    }
    return null;
};
const writeData = (filename, data) => {
    const dataPath = getDataPath(filename);
    const dir = path_1.default.dirname(dataPath);
    if (!fs_1.default.existsSync(dir)) {
        fs_1.default.mkdirSync(dir, { recursive: true });
    }
    fs_1.default.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};
// ==================== TRIP HISTORY ====================
const getTripHistory = (req, res) => {
    try {
        const { driverId } = req.params;
        let data = readData('driver-trips.json');
        if (!data) {
            data = {
                trips: [
                    {
                        id: 'TRIP-001',
                        driverId,
                        date: '2025-12-22',
                        time: '5:30 PM',
                        pickup: 'Hitech City',
                        dropoff: 'Jubilee Hills',
                        distance: '8.5 km',
                        duration: '25 min',
                        fare: 245,
                        status: 'completed',
                        rating: 5,
                        passenger: {
                            name: 'John Doe',
                            phone: '+91 98765 43210'
                        },
                        paymentMethod: 'Wallet'
                    },
                    {
                        id: 'TRIP-002',
                        driverId,
                        date: '2025-12-21',
                        time: '2:30 PM',
                        pickup: 'Gachibowli',
                        dropoff: 'Kukatpally',
                        distance: '12.3 km',
                        duration: '35 min',
                        fare: 320,
                        status: 'completed',
                        rating: 4,
                        passenger: {
                            name: 'Jane Smith',
                            phone: '+91 98765 43211'
                        },
                        paymentMethod: 'Cash'
                    },
                    {
                        id: 'TRIP-003',
                        driverId,
                        date: '2025-12-20',
                        time: '6:45 PM',
                        pickup: 'Madhapur',
                        dropoff: 'Secunderabad',
                        distance: '15.2 km',
                        duration: '40 min',
                        fare: 380,
                        status: 'cancelled',
                        passenger: {
                            name: 'Mike Johnson',
                            phone: '+91 98765 43212'
                        },
                        paymentMethod: 'UPI'
                    }
                ]
            };
            writeData('driver-trips.json', data);
        }
        const driverTrips = data.trips.filter((t) => t.driverId === driverId);
        res.json({
            success: true,
            data: driverTrips
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch trip history'
        });
    }
};
exports.getTripHistory = getTripHistory;
// ==================== DRIVER STATUS ====================
const updateDriverStatus = (req, res) => {
    try {
        const { driverId } = req.params;
        const { status, location } = req.body;
        let data = readData('driver-status.json');
        if (!data) {
            data = { drivers: [] };
        }
        const driverIndex = data.drivers.findIndex((d) => d.driverId === driverId);
        if (driverIndex === -1) {
            data.drivers.push({
                driverId,
                status,
                location,
                lastUpdated: new Date().toISOString()
            });
        }
        else {
            data.drivers[driverIndex] = {
                ...data.drivers[driverIndex],
                status,
                location,
                lastUpdated: new Date().toISOString()
            };
        }
        writeData('driver-status.json', data);
        res.json({
            success: true,
            message: `Driver status updated to ${status}`,
            data: data.drivers.find((d) => d.driverId === driverId)
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update driver status'
        });
    }
};
exports.updateDriverStatus = updateDriverStatus;
const getDriverStatus = (req, res) => {
    try {
        const { driverId } = req.params;
        const data = readData('driver-status.json');
        if (!data) {
            return res.json({
                success: true,
                data: {
                    driverId,
                    status: 'offline',
                    location: null,
                    lastUpdated: new Date().toISOString()
                }
            });
        }
        const driver = data.drivers.find((d) => d.driverId === driverId);
        res.json({
            success: true,
            data: driver || {
                driverId,
                status: 'offline',
                location: null,
                lastUpdated: new Date().toISOString()
            }
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch driver status'
        });
    }
};
exports.getDriverStatus = getDriverStatus;
