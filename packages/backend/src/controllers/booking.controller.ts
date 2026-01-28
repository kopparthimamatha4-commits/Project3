import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';

// --- Types ---
interface Booking {
    id: string;
    userId: string;
    status: 'searching' | 'assigned' | 'arrived' | 'in_progress' | 'completed' | 'cancelled';
    pickup: { name: string; lat?: number; lng?: number, address?: string };
    dropoff: { name: string; lat?: number; lng?: number, address?: string };
    vehicleType: string;
    driverType: 'standard' | 'premium';
    driver?: {
        id: string;
        name: string;
        vehicle: string;
        plate: string;
        rating: number;
        phone: string;
        lat: number;
        lng: number;
        image: string;
    };
    otp: string;
    price: number;
    createdAt: string;
}

// --- Persistence Helpers ---
const getDataPath = (filename: string) => path.join(__dirname, '../data', filename);
const readData = (filename: string) => {
    try {
        const p = getDataPath(filename);
        if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf-8'));
    } catch (e) { console.error(e); }
    return { bookings: [] };
};
const writeData = (filename: string, data: any) => {
    try {
        const dir = path.dirname(getDataPath(filename));
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(getDataPath(filename), JSON.stringify(data, null, 2));
    } catch (e) { console.error(e); }
};

// --- Mock Drivers pool ---
const MOCK_DRIVERS = [
    { id: 'd1', name: 'Rajesh Kumar', vehicle: 'Toyota Etios', plate: 'TS09 EA 4521', rating: 4.8, phone: '+919876543210', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 'd2', name: 'Suresh Reddy', vehicle: 'Maruti Dzire', plate: 'TS07 UB 1234', rating: 4.6, phone: '+919876543211', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
    { id: 'd3', name: 'Ahmed Khan', vehicle: 'Hyundai Xcent', plate: 'TS10 XY 9876', rating: 4.9, phone: '+919876543212', image: 'https://randomuser.me/api/portraits/men/55.jpg' },
];

export const getQuote = (req: Request, res: Response) => {
    // Return mock quotes
    res.json({
        quotes: [
            { id: 'four_wheeler', price: 220, eta: 4 },
            { id: 'two_wheeler', price: 90, eta: 2 }
        ]
    });
};

export const createBooking = (req: Request, res: Response) => {
    const { pickup, dropoff, vehicleType, driverType, userId = 'user_1' } = req.body;

    const db = readData('bookings.json');
    const newBooking: Booking = {
        id: `BK-${Date.now()}`,
        userId,
        status: 'searching',
        pickup,
        dropoff,
        vehicleType,
        driverType,
        otp: Math.floor(1000 + Math.random() * 9000).toString(),
        price: vehicleType === 'two_wheeler' ? 90 : 220, // Mock price
        createdAt: new Date().toISOString()
    };

    db.bookings.push(newBooking);
    writeData('bookings.json', db);

    res.json({ success: true, booking: newBooking });
};

export const getBookingStatus = (req: Request, res: Response) => {
    const { id } = req.params;
    const db = readData('bookings.json');
    const booking = db.bookings.find((b: any) => b.id === id);

    if (!booking) return res.status(404).json({ message: 'Not found' });

    // Mock Matching Logic
    if (booking.status === 'searching') {
        const elapsed = Date.now() - new Date(booking.createdAt).getTime();
        if (elapsed > 4000) { // Match after 4s
            booking.status = 'assigned';
            const driverInfo = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];
            booking.driver = {
                ...driverInfo,
                lat: 17.390, // Mock init loc
                lng: 78.490
            };
            writeData('bookings.json', db);
        }
    }

    res.json(booking);
};

export const cancelBooking = (req: Request, res: Response) => {
    const { id } = req.params;
    const db = readData('bookings.json');
    const idx = db.bookings.findIndex((b: any) => b.id === id);

    if (idx !== -1) {
        db.bookings[idx].status = 'cancelled';
        writeData('bookings.json', db);
        return res.json({ success: true, message: 'Cancelled' });
    }
    res.status(404).json({ message: 'Not found' });
};

// New: Complete/Pay
export const completeBooking = (req: Request, res: Response) => {
    const { id } = req.params;
    const db = readData('bookings.json');
    const idx = db.bookings.findIndex((b: any) => b.id === id);

    if (idx !== -1) {
        db.bookings[idx].status = 'completed';
        writeData('bookings.json', db);
        return res.json({ success: true, message: 'Completed' });
    }
    res.status(404).json({ message: 'Not found' });
};

