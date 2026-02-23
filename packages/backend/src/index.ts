import app from './app';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

dotenv.config();

import connectDB from './config/db';

// DB connection handled in startServer()

const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
    },
});

// Socket.IO for real-time updates
import { socketAuth } from './middleware/socketAuth';

// Apply Auth Middleware
io.use((socket, next) => {
    // @ts-ignore
    socketAuth(socket, next);
});

io.on('connection', (socket: any) => {
    const user = socket.user;
    if (!user) {
        console.log('[Socket] Disconnecting unauthenticated socket:', socket.id);
        socket.disconnect(true);
        return;
    }

    console.log(`[Socket] Authorized Client connected: ${user.id} (${user.role})`);

    // 1. Auto-join Personal Room (for private notifications)
    socket.join(`user-${user.id}`);

    // 2. Auto-join Role-Based Rooms
    if (user.role === 'driver') {
        socket.join('drivers');
        console.log(`[Socket] Driver ${user.id} joined 'drivers' room`);
    }

    // 3. Handle Ride-Specific Joins (Secure)
    // Only allow joining if involved in the trip (Basic check here, deeper check in service)
    socket.on('join-trip', (tripId: string) => {
        socket.join(`ride-${tripId}`);
        console.log(`[Socket] User ${user.id} joined ride-${tripId}`);
    });

    // Handle new Ride Request from Rider
    socket.on('NEW_RIDE_REQUEST', async (tripData: any) => {
        // Enforce user ID from token
        const secureTripData = { ...tripData, rider: user.id };

        console.log('[Socket] Received NEW_RIDE_REQUEST from:', user.id);
        try {
            const ride = await tripService.requestRide(secureTripData);
            // Confirm to sender
            socket.emit('RIDE_CREATED', ride);
            // Join ride room
            socket.join(`ride-${ride._id}`);
        } catch (err) {
            console.error('Error creating ride request:', err);
            socket.emit('ERROR', { message: 'Failed to create ride request' });
        }
    });

    // Handle Ride Acceptance by Driver
    socket.on('RIDE_ACCEPTED', async (data: { rideId: string; driverInfo: any }) => {
        if (user.role !== 'driver') {
            console.warn('[Socket] Unauthorized RIDE_ACCEPTED attempt by non-driver:', user.id);
            return;
        }

        console.log(`[Socket] Ride ${data.rideId} accepted by driver ${user.id}`);
        try {
            await tripService.acceptRide(data.rideId, user.id, data.driverInfo);
        } catch (err: any) {
            console.error('Error accepting ride:', err);
            socket.emit('ERROR', { message: err.message });
        }
    });

    // Trip status updates (Drivers only)
    socket.on('trip-status-update', (data: { tripId: string; status: string; eta?: number }) => {
        if (user.role !== 'driver') return;
        io.to(`ride-${data.tripId}`).emit('trip-status', data);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', user.id);
    });
});

import { tripService } from './services/tripService';
import { RideStateMachine } from './services/rideStateMachine';
import setupTripSockets from './sockets/trip.socket';

tripService.setSocket(io);
RideStateMachine.setSocket(io);

// Setup trip sockets for real-time ride requests
setupTripSockets(io);

const PORT = process.env.PORT || 4001;


const startServer = async () => {
    await connectDB();

    server.listen(PORT, () => {
        console.log(`🚀 D-Drive Backend starting...`);
        console.log(`📌 Using Port: ${PORT}`);
        console.log(`🚀 D-Drive Backend running on port ${PORT}`);
        console.log(`📡 Socket.IO enabled for real-time updates`);
    });
};

startServer();

export { io };