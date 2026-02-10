import app from './app';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

dotenv.config();

import connectDB from './config/db';
connectDB();

const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
    },
});

// Socket.IO for real-time updates
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Join trip room
    socket.on('join-trip', (tripId: string) => {
        socket.join(`ride-${tripId}`);
        console.log(`Socket ${socket.id} joined ride-${tripId}`);
    });

    // Driver location updates
    socket.on('update-location', (data: { rideId: string; driverId: string; location: { lat: number; lng: number } }) => {
        // Broadcast to the specific ride room
        if (data.rideId) {
            io.to(`ride-${data.rideId}`).emit('DRIVER_LOCATION_UPDATE', data.location);
        }
    });

    // Trip status updates
    socket.on('trip-status-update', (data: { tripId: string; status: string; eta?: number }) => {
        io.to(`ride-${data.tripId}`).emit('trip-status', data);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

import { tripService } from './services/tripService';
tripService.setSocket(io);

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
    console.log(`🚀 D-Drive Backend running on port ${PORT}`);
    console.log(`📡 Socket.IO enabled for real-time updates`);
});

export { io };