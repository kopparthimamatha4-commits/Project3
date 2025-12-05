"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBookingStatus = exports.createBooking = void 0;
const createBooking = (req, res) => {
    res.json({ id: 'booking-123', status: 'pending', driverId: null });
};
exports.createBooking = createBooking;
const getBookingStatus = (req, res) => {
    res.json({ id: req.params.id, status: 'assigned', driver: { id: 2, name: 'Driver John', lat: 40.7128, lng: -74.0060 } });
};
exports.getBookingStatus = getBookingStatus;
