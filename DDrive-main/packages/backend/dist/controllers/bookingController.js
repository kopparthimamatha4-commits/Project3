"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateFare = exports.submitRating = exports.cancelBooking = exports.updateBookingStatus = exports.updateBooking = exports.getUserBookings = exports.getBooking = exports.createBooking = void 0;
const jsonStore_1 = require("../utils/jsonStore");
const bookingsStore = new jsonStore_1.JsonStore('bookings.json');
const driversStore = new jsonStore_1.JsonStore('drivers.json');
const createBooking = async (req, res) => {
    try {
        const bookings = await bookingsStore.read();
        const newBooking = {
            id: `BOOK-${Date.now().toString().slice(-6)}`,
            userId: req.body.userId || '1',
            driverId: req.body.driverId,
            pickupLocation: req.body.pickupLocation,
            dropLocation: req.body.dropLocation,
            vehicleType: req.body.vehicleType,
            status: 'pending',
            otp: Math.floor(1000 + Math.random() * 9000).toString(),
            distance: req.body.distance || 0,
            duration: req.body.duration || 0,
            fare: req.body.fare || {
                baseFare: 0,
                distanceFare: 0,
                timeFare: 0,
                tax: 0,
                discount: 0,
                couponCode: null,
                total: 0
            },
            paymentMethod: null,
            paymentStatus: 'pending',
            rating: null,
            feedback: null,
            suggestedComments: [],
            tripStartTime: null,
            tripEndTime: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        bookings.push(newBooking);
        await bookingsStore.write(bookings);
        res.status(201).json(newBooking);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create booking' });
    }
};
exports.createBooking = createBooking;
const getBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const bookings = await bookingsStore.read();
        const booking = bookings.find((b) => b.id === bookingId);
        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        res.json(booking);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch booking' });
    }
};
exports.getBooking = getBooking;
const getUserBookings = async (req, res) => {
    try {
        const { userId } = req.params;
        const bookings = await bookingsStore.read();
        const userBookings = bookings.filter((b) => b.userId === userId);
        res.json(userBookings);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch bookings' });
    }
};
exports.getUserBookings = getUserBookings;
const updateBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const bookings = await bookingsStore.read();
        const bookingIndex = bookings.findIndex((b) => b.id === bookingId);
        if (bookingIndex === -1) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        bookings[bookingIndex] = {
            ...bookings[bookingIndex],
            ...req.body,
            updatedAt: new Date().toISOString()
        };
        await bookingsStore.write(bookings);
        res.json(bookings[bookingIndex]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update booking' });
    }
};
exports.updateBooking = updateBooking;
const updateBookingStatus = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { status } = req.body;
        const bookings = await bookingsStore.read();
        const bookingIndex = bookings.findIndex((b) => b.id === bookingId);
        if (bookingIndex === -1) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        bookings[bookingIndex].status = status;
        bookings[bookingIndex].updatedAt = new Date().toISOString();
        // Update timestamps based on status
        if (status === 'started') {
            bookings[bookingIndex].tripStartTime = new Date().toISOString();
        }
        else if (status === 'completed') {
            bookings[bookingIndex].tripEndTime = new Date().toISOString();
        }
        await bookingsStore.write(bookings);
        res.json(bookings[bookingIndex]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update booking status' });
    }
};
exports.updateBookingStatus = updateBookingStatus;
const cancelBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { reason } = req.body;
        const bookings = await bookingsStore.read();
        const bookingIndex = bookings.findIndex((b) => b.id === bookingId);
        if (bookingIndex === -1) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        bookings[bookingIndex].status = 'cancelled';
        bookings[bookingIndex].cancellationReason = reason || 'User cancelled';
        bookings[bookingIndex].fare.cancellationFee = 25;
        bookings[bookingIndex].updatedAt = new Date().toISOString();
        await bookingsStore.write(bookings);
        res.json(bookings[bookingIndex]);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to cancel booking' });
    }
};
exports.cancelBooking = cancelBooking;
const submitRating = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { rating, feedback, suggestedComments } = req.body;
        const bookings = await bookingsStore.read();
        const bookingIndex = bookings.findIndex((b) => b.id === bookingId);
        if (bookingIndex === -1) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        bookings[bookingIndex].rating = rating;
        bookings[bookingIndex].feedback = feedback;
        bookings[bookingIndex].suggestedComments = suggestedComments || [];
        bookings[bookingIndex].updatedAt = new Date().toISOString();
        await bookingsStore.write(bookings);
        res.json({ success: true, message: 'Rating submitted successfully' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to submit rating' });
    }
};
exports.submitRating = submitRating;
const calculateFare = async (req, res) => {
    try {
        const { distance, duration, vehicleType, couponCode } = req.body;
        const drivers = await driversStore.read();
        const driver = drivers.find((d) => d.vehicleType === vehicleType && d.isAvailable);
        if (!driver) {
            return res.status(404).json({ error: 'No driver available for this vehicle type' });
        }
        const baseFare = driver.baseFare;
        const distanceFare = distance * driver.pricePerKm;
        const timeFare = duration * 1; // ₹1 per minute
        const subtotal = baseFare + distanceFare + timeFare;
        const tax = subtotal * 0.1; // 10% tax
        let discount = 0;
        let appliedCoupon = null;
        // Apply coupon if provided
        if (couponCode) {
            const couponsStore = new jsonStore_1.JsonStore('coupons.json');
            const coupons = await couponsStore.read();
            const coupon = coupons.find((c) => c.code === couponCode && c.isActive);
            if (coupon && subtotal >= coupon.minAmount) {
                if (coupon.discountType === 'percentage') {
                    discount = Math.min((subtotal * coupon.discount) / 100, coupon.maxDiscount);
                }
                else {
                    discount = Math.min(coupon.discount, coupon.maxDiscount);
                }
                appliedCoupon = coupon.code;
            }
        }
        const total = subtotal + tax - discount;
        const fare = {
            baseFare,
            distanceFare: Math.round(distanceFare * 100) / 100,
            timeFare: Math.round(timeFare * 100) / 100,
            tax: Math.round(tax * 100) / 100,
            discount: Math.round(discount * 100) / 100,
            couponCode: appliedCoupon,
            total: Math.round(total * 100) / 100
        };
        res.json(fare);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to calculate fare' });
    }
};
exports.calculateFare = calculateFare;
