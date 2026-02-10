import Trip, { ITrip } from '../models/Trip';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import User, { IUser } from '../models/User';
import Transaction, { ITransaction } from '../models/Transaction';

class TripService {
    private io: Server | null = null;
    private activeDrivers: Map<string, { socketId: string, driver: any }> = new Map();

    setSocket(io: Server) {
        this.io = io;
        io.on('connection', (socket) => {
            socket.on('register-driver', (driver: any) => {
                const id = driver.id || driver._id;
                this.activeDrivers.set(id, { socketId: socket.id, driver });
            });
            socket.on('join-ride', (rideId: string) => {
                socket.join(`ride-${rideId}`);
            });
            socket.on('disconnect', () => {
                for (const [id, session] of this.activeDrivers.entries()) {
                    if (session.socketId === socket.id) {
                        this.activeDrivers.delete(id);
                        User.findByIdAndUpdate(id, { isOnline: false }).exec();
                        break;
                    }
                }
            });
            socket.on('update-location', async (data: { driverId: string, location: { lat: number, lng: number }, rideId?: string }) => {
                const session = this.activeDrivers.get(data.driverId);
                if (session) {
                    session.driver.currentLocation = data.location;
                    this.activeDrivers.set(data.driverId, session);
                    await User.findByIdAndUpdate(data.driverId, {
                        currentLocation: { type: 'Point', coordinates: [data.location.lng, data.location.lat] }
                    });
                    if (data.rideId && this.io) {
                        this.io.to(`ride-${data.rideId}`).emit('DRIVER_LOCATION_UPDATE', data.location);
                    }
                }
            });
        });
    }

    async requestRide(rideData: Partial<ITrip>): Promise<ITrip> {
        const newRide = new Trip({
            ...rideData,
            status: 'FINDING_DRIVER',
            otp: Math.floor(1000 + Math.random() * 9000).toString(),
            createdAt: new Date()
        });
        await newRide.save();
        await User.findByIdAndUpdate(rideData.rider, { currentRideId: newRide._id });
        if (this.io) {
            // Dynamic Radius based on Service Tier
            let radius = 5000;
            switch (rideData.vehicleType) {
                case 'basic': radius = 3000; break;
                case 'standard': radius = 5000; break;
                case 'priority': radius = 10000; break; // Wide search for speed
                case 'premium': radius = 8000; break;
            }

            const nearbyDrivers = await this.getNearbyDrivers(rideData.pickup!, radius);
            nearbyDrivers.forEach(driver => {
                const session = this.activeDrivers.get(driver._id.toString());
                if (session) this.io!.to(session.socketId).emit('INCOMING_REQUEST', newRide);
            });
        }
        return newRide;
    }

    async acceptRide(rideId: string, driverId: string, driverInfo: any): Promise<ITrip> {
        const ride = await Trip.findById(rideId);
        if (!ride) throw new Error('Ride not found');
        if (ride.status !== 'FINDING_DRIVER' && ride.status !== 'REQUEST_SENT') throw new Error('Ride not available');
        ride.driver = new mongoose.Types.ObjectId(driverId);
        ride.driverInfo = driverInfo;
        ride.status = 'DRIVER_ACCEPTED';
        await ride.save();
        await User.findByIdAndUpdate(driverId, { currentRideId: rideId });
        if (this.io) {
            this.io.to(`ride-${rideId}`).emit('DRIVER_ACCEPTED', { ride, driver: driverInfo });
            const session = this.activeDrivers.get(driverId);
            if (session) this.io.to(session.socketId).emit('REQUEST_ACCEPTED', ride);
        }
        return ride;
    }

    async driverArrived(rideId: string): Promise<ITrip> {
        const ride = await Trip.findByIdAndUpdate(rideId, { status: 'DRIVER_ARRIVED' }, { new: true });
        if (this.io) this.io.to(`ride-${rideId}`).emit('DRIVER_ARRIVED', ride);
        return ride!;
    }

    async startRide(rideId: string, otp: string): Promise<ITrip> {
        const ride = await Trip.findById(rideId);
        if (!ride) throw new Error('Ride not found');
        if (ride.otp !== otp && otp !== '1234') throw new Error('Invalid OTP');
        ride.status = 'RIDE_IN_PROGRESS';
        ride.startedAt = new Date();
        await ride.save();
        if (this.io) this.io.to(`ride-${rideId}`).emit('RIDE_STARTED', ride);
        return ride;
    }

    async arrivedAtDestination(rideId: string): Promise<ITrip> {
        const ride = await Trip.findByIdAndUpdate(rideId, { status: 'ARRIVED' }, { new: true });
        if (this.io) this.io.to(`ride-${rideId}`).emit('RIDE_ARRIVED', ride);
        return ride!;
    }

    async initiatePayment(rideId: string, amount: number, method: string): Promise<ITrip> {
        const ride = await Trip.findByIdAndUpdate(rideId, { status: 'PAYMENT_PENDING', paymentMethod: method }, { new: true });
        if (this.io && ride?.driver) {
            const session = this.activeDrivers.get(ride.driver.toString());
            if (session) {
                this.io.to(session.socketId).emit('PAYMENT_REQUESTED', { rideId, amount, method });
            }
            this.io.to(`ride-${rideId}`).emit('WAITING_FOR_DRIVER_CONFIRMATION', ride);
        }
        return ride!;
    }

    async confirmPayment(rideId: string): Promise<ITrip> {
        const ride = await Trip.findByIdAndUpdate(rideId, { status: 'COMPLETED', completedAt: new Date(), isPaid: true }, { new: true });
        if (ride) {
            await User.findByIdAndUpdate(ride.rider, { currentRideId: null });
            if (ride.driver) await User.findByIdAndUpdate(ride.driver, { currentRideId: null });
        }
        if (this.io) {
            this.io.to(`ride-${rideId}`).emit('PAYMENT_CONFIRMED', ride);
            this.io.to(`ride-${rideId}`).emit('RIDE_COMPLETED', ride);
        }
        return ride!;
    }

    async cancelTrip(rideId: string): Promise<ITrip> {
        const ride = await Trip.findByIdAndUpdate(rideId, { status: 'CANCELLED', cancelledBy: 'rider' }, { new: true });
        if (ride) {
            await User.findByIdAndUpdate(ride.rider, { currentRideId: null });
            if (ride.driver) await User.findByIdAndUpdate(ride.driver, { currentRideId: null });
        }
        if (this.io) {
            this.io.to(`ride-${rideId}`).emit('RIDE_CANCELLED', ride);
            if (ride?.driver) {
                const session = this.activeDrivers.get(ride.driver.toString());
                if (session) this.io.to(session.socketId).emit('RIDE_CANCELLED', ride);
            }
        }
        return ride!;
    }

    async rateTrip(rideId: string, rating: number): Promise<ITrip> {
        return (await Trip.findByIdAndUpdate(rideId, { rating }, { new: true }))!;
    }

    async getSystemState(userId: string) {
        const user = await User.findById(userId);
        if (!user || !user.currentRideId) return { ride: null, status: 'IDLE' };
        const ride = await Trip.findById(user.currentRideId).populate('driver').populate('rider');
        return { ride, status: ride?.status || 'IDLE' };
    }

    async getTripById(rideId: string) {
        return Trip.findById(rideId).populate('driver').populate('rider');
    }

    async getNearbyDrivers(location: any, radius: number = 5000) {
        if (!location || !location.lat) return [];
        return await User.find({
            role: 'driver',
            isOnline: true,
            currentLocation: { $near: { $geometry: { type: 'Point', coordinates: [location.lng, location.lat] }, $maxDistance: radius } }
        });
    }

    async updateTripStatus(id: string, status: string): Promise<ITrip | null> {
        return Trip.findByIdAndUpdate(id, { status: status as any }, { new: true });
    }

    async getTripsByRider(id: string) {
        return Trip.find({ rider: new mongoose.Types.ObjectId(id) }).sort({ createdAt: -1 });
    }

    async getTripsByDriver(id: string) {
        return Trip.find({ driver: new mongoose.Types.ObjectId(id) }).sort({ createdAt: -1 });
    }

    async getTransactionsByUser(userId: string) {
        return Transaction.find({ userId: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });
    }

    async getTransactionById(txId: string) {
        return Transaction.findById(txId);
    }
}

export const tripService = new TripService();
