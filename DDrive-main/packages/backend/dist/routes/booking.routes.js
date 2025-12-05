"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const booking_controller_1 = require("../controllers/booking.controller");
const router = (0, express_1.Router)();
router.post('/create', booking_controller_1.createBooking);
router.get('/:id/status', booking_controller_1.getBookingStatus);
exports.default = router;
