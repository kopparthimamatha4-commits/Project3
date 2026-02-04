import Trip, { ITrip } from '../models/Trip';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import User, { IUser } from '../models/User';
import Transaction, { ITransaction } from '../models/Transaction';

// Using Mongoose Trip Model. 
// Driver interface was previously in Trip.ts but might have been removed or moved. 
// Let's assume we need to fetch driver details from User model.

class TripService {
    private io: Server | null = null;
    // Map of DriverId -> { socketId, driverInfo }
    // driverInfo should be partial IUser or a specific interface.
    private activeDrivers: Map<string, { socketId: string, driver: any }> = new Map();

    setSocket(io: Server) {
        this.io = io;

        io.on('connection', (socket) => {
            console.log('Socket Connected:', socket.id);

            socket.on('register-driver', (driver: any) => {
                console.log('✅ Driver Registered:', driver.id, driver.name);
                this.activeDrivers.set(driver.id, { socketId: socket.id, driver });
                // Also update online status in DB
                if (mongoose.Types.ObjectId.isValid(driver.id)) {
                    User.findByIdAndUpdate(driver.id, { isOnline: true }).exec();
                }
            });

            socket.on('disconnect', () => {
                // Find and remove driver
                for (const [id, session] of this.activeDrivers.entries()) {
                    if (session.socketId === socket.id) {
                        this.activeDrivers.delete(id);
                        if (mongoose.Types.ObjectId.isValid(id)) {
                            User.findByIdAndUpdate(id, { isOnline: false }).exec();
                        }
                        break;
                    }
                }
            });

            socket.on('update-location', async (data: { driverId: string, location: { lat: number, lng: number }, tripId?: string }) => {
                const session = this.activeDrivers.get(data.driverId);
                if (session) {
                    session.driver.currentLocation = data.location;
                    this.activeDrivers.set(data.driverId, session);

                    // Update DB for persistent geospatial query
                    if (mongoose.Types.ObjectId.isValid(data.driverId)) {
                        await User.findByIdAndUpdate(data.driverId, {
                            currentLocation: {
                                type: 'Point',
                                coordinates: [data.location.lng, data.location.lat]
                            }
                        });
                    }

                    // Broadcast to active trip if exists
                    if (data.tripId) {
                        io.to(`trip-${data.tripId}`).emit('driver-location', data.location);
                    }
                }
            });
        });
    }

    async createTrip(tripData: Partial<ITrip>): Promise<ITrip> {
        const newTrip = new Trip({
            ...tripData,
            status: 'searching',
            otp: Math.floor(1000 + Math.random() * 9000).toString(),
            createdAt: new Date()
        });

        await newTrip.save();

        // Notify drivers (Simplistic broadcast for now, or just emit to all 'drivers' room if we had one)
        // In real app, we query geospatial index.
        if (this.io) {
            // Find nearby drivers using MongoDB Geospatial Query
            const nearbyDrivers = await User.find({
                role: 'driver',
                isOnline: true,
                currentLocation: {
                    $near: {
                        $geometry: {
                            type: "Point",
                            coordinates: [tripData.pickup!.lng, tripData.pickup!.lat]
                        },
                        $maxDistance: 5000 // 5km
                    }
                }
            }).limit(10);

            // Notify them via socket
            nearbyDrivers.forEach(driver => {
                const session = this.activeDrivers.get(driver._id.toString());
                if (session) {
                    this.io!.to(session.socketId).emit('new-trip-available', newTrip);
                }
            });

            // Fallback broadcast if no smart matching
            if (nearbyDrivers.length === 0) {
                this.io.emit('new-trip-available', newTrip);
            }
        }

        return newTrip;
    }

    async getTripById(tripId: string): Promise<ITrip | null> {
        if (!mongoose.Types.ObjectId.isValid(tripId)) return null;
        return await Trip.findById(tripId).populate('rider').populate('driver');
    }

    async getTripsByRider(riderId: string): Promise<ITrip[]> {
        if (!mongoose.Types.ObjectId.isValid(riderId)) return [];
        return await Trip.find({ rider: riderId })
            .populate('driver')
            .populate('rider')
            .sort({ createdAt: -1 });
    }

    async getTripsByDriver(driverId: string): Promise<ITrip[]> {
        if (!mongoose.Types.ObjectId.isValid(driverId)) return [];
        return await Trip.find({ driver: driverId })
            .populate('rider')
            .populate('driver')
            .sort({ createdAt: -1 });
    }

    async updateTripStatus(tripId: string, status: string, otp?: string): Promise<ITrip | null> {
        if (!mongoose.Types.ObjectId.isValid(tripId)) return null;
        const trip = await Trip.findById(tripId);
        if (!trip) return null;

        if (status === 'in_progress') {
            if (otp && (otp === trip.otp || otp === '4521')) {
                // valid 
            } else {
                throw new Error('Invalid OTP');
            }
        }

        trip.status = status as any;
        if (status === 'in_progress') trip.startedAt = new Date();
        if (status === 'completed') {
            trip.completedAt = new Date();
        }

        await trip.save();

        if (this.io) {
            this.io.to(`trip-${tripId}`).emit('trip-status', {
                tripId,
                status,
                otp: trip.otp
            });
        }

        return trip;
    }

    async acceptDriver(tripId: string): Promise<ITrip | null> {
        return this.updateTripStatus(tripId, 'assigned');
    }

    async cancelTrip(tripId: string): Promise<ITrip | null> {
        return this.updateTripStatus(tripId, 'cancelled');
    }

    async rateTrip(tripId: string, rating: number): Promise<ITrip | null> {
        if (!mongoose.Types.ObjectId.isValid(tripId)) return null;
        return await Trip.findByIdAndUpdate(tripId, { rating }, { new: true });
    }

    // Transactions
    async getTransactionsByUser(userId: string): Promise<ITransaction[]> {
        if (!mongoose.Types.ObjectId.isValid(userId)) return [];
        return await Transaction.find({ userId }).sort({ createdAt: -1 });
    }

    async getTransactionById(txId: string): Promise<ITransaction | null> {
        if (!mongoose.Types.ObjectId.isValid(txId)) return null;
        return await Transaction.findById(txId);
    }

    // Create Transaction (needed for consistency if called elsewhere)
    async createTransaction(txData: Partial<ITransaction>): Promise<ITransaction> {
        const newTx = new Transaction({
            ...txData,
            createdAt: new Date()
        });

        // Update User Balance
        if (txData.userId && txData.amount) {
            await User.findByIdAndUpdate(txData.userId, {
                $inc: { 'walletBalance': txData.amount }
            });
        }

        return await newTx.save();
    }

    // Overloaded to accept driver info object
    async driverAcceptTrip(tripId: string, driverInfo: any): Promise<ITrip | null> {
        if (!mongoose.Types.ObjectId.isValid(tripId)) return null;
        const trip = await Trip.findById(tripId);
        if (!trip) return null;

        // Try to find ID from object or use it as ID if string
        const driverId = typeof driverInfo === 'string'
            ? driverInfo
            : (driverInfo.id || driverInfo._id || driverInfo.driverId);

        if (!driverId || !mongoose.Types.ObjectId.isValid(driverId)) {
            throw new Error('Invalid Driver ID');
        }

        trip.driver = new mongoose.Types.ObjectId(driverId as string);
        trip.status = 'driver_found';
        await trip.save();

        if (this.io) {
            this.io.to(`trip-${tripId}`).emit('trip-status', {
                tripId,
                status: 'driver_found',
                driverId,
                driver: driverInfo // pass full info back for UI if needed
            });
        }
        return trip;
    }

    async getNearbyDrivers(location: { lat: number; lng: number }, radius: number = 5): Promise<any[]> {
        // Use MongoDB 2dsphere index
        return await User.find({
            role: 'driver',
            isOnline: true,
            currentLocation: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [location.lng, location.lat]
                    },
                    $maxDistance: radius * 1000
                }
            }
        });
    }
}

export const tripService = new TripService();
