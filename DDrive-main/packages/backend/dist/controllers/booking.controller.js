"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelBooking = exports.getBookingStatus = exports.createBooking = exports.getQuote = void 0;
// Mock Database
let bookings = [];
// Mock Drivers
const DRIVERS = [
    { id: 'D101', name: 'Rajesh Kumar', vehicle: 'Toyota Etios', plate: 'KA03 AB 1234', lat: 17.3850, lng: 78.4867, rating: 4.8, type: 'daily' },
    { id: 'D102', name: 'Suresh Reddy', vehicle: 'Maruti Dzire', plate: 'TS09 CD 5678', lat: 17.4485, lng: 78.3908, rating: 4.6, type: 'daily' },
    { id: 'D103', name: 'Vikram Singh', vehicle: 'Innova Crysta', plate: 'AP28 XY 9999', lat: 17.4000, lng: 78.4500, rating: 4.9, type: 'outstation' }
];
// Helper: Calculate distance (Haversine - simplified mock)
const calculateDistance = (p1, p2) => {
    // Mock distance for now, return 15km
    return 15;
};
// --- Endpoints ---
const getQuote = (req, res) => {
    const { pickup, dropoff, type = 'daily', tripType = 'one-way' } = req.body;
    // Base Rates
    const distance = calculateDistance(pickup, dropoff);
    const multiplier = type === 'outstation' ? 2.5 : 1; // Outstation is more expensive
    let vehicles = [];
    if (type === 'daily') {
        vehicles = [
            { id: 'mini', name: 'Mini', image: '🚗', capacity: 4, price: Math.round(distance * 12 * multiplier), eta: 3, desc: 'Comfy hatchbacks' },
            { id: 'sedan', name: 'Sedan', image: '🚙', capacity: 4, price: Math.round(distance * 15 * multiplier), eta: 5, desc: 'Spacious sedans' },
            { id: 'bike', name: 'Bike', image: '🏍️', capacity: 1, price: Math.round(distance * 6 * multiplier), eta: 2, desc: 'Fastest ride' },
            { id: 'auto', name: 'Auto', image: '🛺', capacity: 3, price: Math.round(distance * 9 * multiplier), eta: 4, desc: 'Doorstep pickup' },
        ];
    }
    else if (type === 'outstation') {
        vehicles = [
            { id: 'sedan-out', name: 'Sedan (AC)', image: '🚙', capacity: 4, price: Math.round(distance * 18 * multiplier) + 500, eta: 30, desc: 'Comfortable for long trips' },
            { id: 'suv-out', name: 'SUV (AC)', image: '🚐', capacity: 6, price: Math.round(distance * 24 * multiplier) + 800, eta: 45, desc: 'Perfect for families' },
        ];
        if (tripType === 'round-trip') {
            vehicles = vehicles.map(v => ({ ...v, price: v.price * 1.8 })); // Round trip discount logic
        }
    }
    res.json({
        quotes: vehicles,
        distance,
        type
    });
};
exports.getQuote = getQuote;
const createBooking = (req, res) => {
    const { pickup, dropoff, vehicleId, type, tripInfo, price } = req.body;
    const newBooking = {
        id: `BK-${Date.now()}`,
        status: 'searching',
        type: type || 'daily',
        pickup,
        dropoff,
        vehicleId,
        tripInfo: type === 'outstation' ? tripInfo : undefined,
        price: price || 0,
        driverId: null,
        otp: Math.floor(1000 + Math.random() * 9000),
        createdAt: new Date()
    };
    bookings.push(newBooking);
    res.json(newBooking);
};
exports.createBooking = createBooking;
const getBookingStatus = (req, res) => {
    const { id } = req.params;
    const booking = bookings.find(b => b.id === id);
    if (!booking) {
        res.status(404).json({ message: 'Booking not found' });
        return;
    }
    // Simulate Match Logic
    const timeDiff = new Date().getTime() - new Date(booking.createdAt).getTime();
    if (booking.status === 'searching' && timeDiff > 4000) {
        // Find suitable driver
        const driver = DRIVERS.find(d => (booking.type === 'outstation' ? d.type === 'outstation' : d.type === 'daily')) || DRIVERS[0]; // Fallback
        booking.status = 'assigned';
        booking.driverId = driver.id;
    }
    if (booking.status === 'assigned') {
        const driver = DRIVERS.find(d => d.id === booking.driverId);
        res.json({ ...booking, driver });
    }
    else {
        res.json(booking);
    }
};
exports.getBookingStatus = getBookingStatus;
const cancelBooking = (req, res) => {
    const { id } = req.params;
    const booking = bookings.find(b => b.id === id);
    if (booking) {
        booking.status = 'cancelled';
        res.json({ message: 'Booking cancelled' });
    }
    else {
        res.status(404).json({ message: 'Booking not found' });
    }
};
exports.cancelBooking = cancelBooking;
