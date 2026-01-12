"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.io = void 0;
const app_1 = __importDefault(require("./app"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const server = (0, http_1.createServer)(app_1.default);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: '*',
    },
});
exports.io = io;
// Socket.IO for real-time updates
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    // Join trip room
    socket.on('join-trip', (tripId) => {
        socket.join(`trip-${tripId}`);
        console.log(`Socket ${socket.id} joined trip-${tripId}`);
    });
    // Driver location updates
    socket.on('driver-location-update', (data) => {
        io.to(`trip-${data.tripId}`).emit('driver-location', data.location);
    });
    // Trip status updates
    socket.on('trip-status-update', (data) => {
        io.to(`trip-${data.tripId}`).emit('trip-status', data);
    });
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});
const tripService_1 = require("./services/tripService");
tripService_1.tripService.setSocket(io);
const PORT = process.env.PORT || 4001;
server.listen(PORT, () => {
    console.log(`🚀 D-Drive Backend running on port ${PORT}`);
    console.log(`📡 Socket.IO enabled for real-time updates`);
});
// Trigger restart for vehicle routes update
