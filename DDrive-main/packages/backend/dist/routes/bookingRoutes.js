"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bookingController_1 = require("../controllers/bookingController");
const router = express_1.default.Router();
// Booking CRUD
router.post('/', bookingController_1.createBooking);
router.get('/:bookingId', bookingController_1.getBooking);
router.get('/user/:userId', bookingController_1.getUserBookings);
router.put('/:bookingId', bookingController_1.updateBooking);
// Booking actions
router.put('/:bookingId/status', bookingController_1.updateBookingStatus);
router.post('/:bookingId/cancel', bookingController_1.cancelBooking);
router.post('/:bookingId/rating', bookingController_1.submitRating);
// Fare calculation
router.post('/calculate-fare', bookingController_1.calculateFare);
exports.default = router;
