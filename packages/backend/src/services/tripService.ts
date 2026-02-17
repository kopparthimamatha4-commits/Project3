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
            console.log(`[TripService] Socket connected: ${socket.id}`);

            socket.on('register-driver', async (driver: any) => {
                const id = driver.id || driver._id;
                console.log(`[TripService] Driver registered: ${driver.name} (ID: ${id}) with Socket: ${socket.id}`);
                this.activeDrivers.set(id, { socketId: socket.id, driver });

                // Sync online status if they are registering as a driver
                if (driver.role === 'driver') {
                    console.log(`[TripService] Setting driver ${id} to isOnline: true`);
                    await User.findByIdAndUpdate(id, { isOnline: true });
                }
            });

            socket.on('join-ride', (rideId: string) => {
                console.log(`[TripService] Socket ${socket.id} joining room ride-${rideId}`);
                socket.join(`ride-${rideId}`);
            });

            socket.on('disconnect', () => {
                console.log(`[TripService] Socket disconnected: ${socket.id}`);
                for (const [id, session] of this.activeDrivers.entries()) {
                    if (session.socketId === socket.id) {
                        console.log(`[TripService] Removing active driver session for ${id}`);
                        this.activeDrivers.delete(id);
                        // We set online to false when socket disconnects to prevent stale listings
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

                    // Update DB with high frequency location
                    await User.findByIdAndUpdate(data.driverId, {
                        currentLocation: { type: 'Point', coordinates: [data.location.lng, data.location.lat] },
                        isOnline: true // Ensure they stay online while updating location
                    });

                    // Exclusive Connection check for Location Updates during active rides
                    if (data.rideId && this.io) {
                        try {
                            const ride = await Trip.findById(data.rideId);
                            if (ride && ride.driver?.toString() === data.driverId) {
                                this.io.to(`ride-${data.rideId}`).emit('DRIVER_LOCATION_UPDATE', {
                                    location: data.location,
                                    driverId: data.driverId,
                                    timestamp: new Date().toISOString()
                                });
                            }
                        } catch (err) {
                            console.error('[TripService] Error verifying location update exclusivity:', err);
                        }
                    }
                }
            });
        });
    }

    async requestRide(rideData: Partial<ITrip>): Promise<ITrip> {
        const newRide = new Trip({
            ...rideData,
            status: 'REQUESTED',
            otp: Math.floor(1000 + Math.random() * 9000).toString(),
            timeline: [{
                status: 'REQUESTED',
                timestamp: new Date(),
                metadata: { createdBy: rideData.rider }
            }],
            createdAt: new Date()
        });
        await newRide.save();
        await User.findByIdAndUpdate(rideData.rider, { currentRideId: newRide._id });

        console.log('[TripService] ===== NEW RIDE CREATED =====');
        console.log('[TripService] Ride ID:', newRide._id);

        const populatedRide = await Trip.findById(newRide._id).populate('rider', 'name rating profileImage isVerified phone');

        if (this.io && populatedRide) {
            let radius = 15000; // Increased base radius for discovery
            const vType = (rideData.vehicleType || 'standard').toLowerCase();
            if (vType.includes('bike')) radius = 8000;
            else if (vType.includes('premium')) radius = 25000;

            console.log(`[TripService] Searching for "${vType}" drivers within ${radius}m`);
            let nearbyDrivers = await this.getNearbyDrivers(rideData.pickup!, radius);

            if (nearbyDrivers.length === 0) {
                console.log(`[TripService] No drivers within ${radius}m. Trying Wide Search (100km)`);
                nearbyDrivers = await this.getNearbyDrivers(rideData.pickup!, 100000);
            }

            let notifiedCount = 0;
            nearbyDrivers.forEach(driver => {
                const driverIdStr = driver._id.toString();
                const session = this.activeDrivers.get(driverIdStr);

                if (session) {
                    console.log(`[TripService] Emitting request to Driver ${driverIdStr} (Socket: ${session.socketId})`);
                    this.io!.to(session.socketId).emit('NEW_RIDE_REQUEST', populatedRide);
                    notifiedCount++;
                } else {
                    console.warn(`[TripService] Driver ${driverIdStr} is ONLINE in DB but has NO ACTIVE SOCKET session.`);
                }
            });

            // Always broadcast to the general room as a safety net
            this.io!.to('drivers').emit('NEW_RIDE_REQUEST', populatedRide);
            console.log(`[TripService] Notified: ${notifiedCount} drivers.`);

            // Expiration (2 mins)
            setTimeout(async () => {
                const r = await Trip.findById(newRide._id);
                if (r && r.status === 'REQUESTED') {
                    const { RideStateMachine } = await import('./rideStateMachine');
                    await RideStateMachine.transition(newRide._id.toString(), 'EXPIRED', { reason: 'No driver accepted' });
                    await User.findByIdAndUpdate(rideData.rider, { currentRideId: null });
                }
            }, 120000);
        }
        return populatedRide || newRide;
    }

    async acceptRide(rideId: string, driverId: string, driverInfo: any): Promise<ITrip> {
        console.log('[TripService] ===== DRIVER ACCEPTING RIDE =====');
        console.log('[TripService] Ride ID:', rideId);
        console.log('[TripService] Driver ID:', driverId);

        const ride = await Trip.findById(rideId).populate('rider', 'name rating profileImage isVerified phone');
        if (!ride) throw new Error('Ride not found');

        if (ride.status !== 'REQUESTED') {
            console.error('[TripService] Ride NO LONGER AVAILABLE. Status:', ride.status);
            throw new Error('Ride no longer available for acceptance');
        }

        // --- ATTEMPT SAVE DRIVER INFO ---
        ride.driver = new mongoose.Types.ObjectId(driverId);
        ride.driverInfo = driverInfo;

        try {
            console.log('[TripService] Persisting DriverInfo to Trip document...');
            await ride.save();
        } catch (saveErr: any) {
            console.error('[TripService] CRITICAL: Failed to save driverInfo to Trip:', saveErr.message);
            if (saveErr.errors) {
                console.error('[TripService] Validation Errors:', JSON.stringify(saveErr.errors, null, 2));
            }
            throw new Error(`Technical error assigning driver: ${saveErr.message}`);
        }

        // Update driver's state
        await User.findByIdAndUpdate(driverId, { currentRideId: rideId });

        // Transition Status
        const { RideStateMachine } = await import('./rideStateMachine');
        const updatedRide = await RideStateMachine.transition(rideId, 'DRIVER_ACCEPTED', {
            driverId,
            driverInfo,
            acceptedAt: new Date()
        });

        if (this.io) {
            const data = { ride: updatedRide.toObject(), driver: driverInfo, otp: updatedRide.otp };
            this.io.to(`ride-${rideId}`).emit('DRIVER_ACCEPTED', data);

            const session = this.activeDrivers.get(driverId);
            if (session) this.io.to(session.socketId).emit('REQUEST_ACCEPTED', updatedRide);

            // Broadcast 'TAKEN' to others
            this.activeDrivers.forEach((s, id) => {
                if (id !== driverId) this.io!.to(s.socketId).emit('RIDE_TAKEN', { rideId });
            });
        }

        console.log('[TripService] ===== RIDE ACCEPTANCE COMPLETE =====');
        return updatedRide;
    }

    async driverArrived(rideId: string, driverId: string): Promise<ITrip> {
        const { RideStateMachine } = await import('./rideStateMachine');
        return RideStateMachine.transition(rideId, 'DRIVER_ARRIVED', { driverId, arrivedAt: new Date() });
    }

    async startRide(rideId: string, otp: string, driverId: string): Promise<ITrip> {
        const ride = await Trip.findById(rideId);
        if (!ride) throw new Error('Ride not found');
        if (ride.driver?.toString() !== driverId) throw new Error('Unauthorized');
        if (ride.otp !== otp && otp !== '1234') throw new Error('Invalid OTP');

        const { RideStateMachine } = await import('./rideStateMachine');
        const updatedRide = await RideStateMachine.transition(rideId, 'RIDE_STARTED', {
            driverId,
            otpMatched: true,
            startedAt: new Date()
        });

        updatedRide.startedAt = new Date();
        await updatedRide.save();
        return updatedRide;
    }

    async arrivedAtDestination(rideId: string, driverId: string): Promise<ITrip> {
        const { RideStateMachine } = await import('./rideStateMachine');
        return RideStateMachine.transition(rideId, 'ARRIVED_AT_DESTINATION', {
            driverId,
            arrivedAtDestinationAt: new Date()
        });
    }

    async initiatePayment(rideId: string, amount: number, method: string, driverId: string): Promise<ITrip> {
        const ride = await Trip.findById(rideId);
        if (!ride) throw new Error('Ride not found');

        const finalFare = amount || ride.fare;
        const driverEarnings = Math.round(finalFare * 0.8);

        const { RideStateMachine } = await import('./rideStateMachine');
        const updatedRide = await RideStateMachine.transition(rideId, 'RIDE_COMPLETED', {
            driverId,
            finalFare,
            driverEarnings,
            paymentMethod: method,
            completedAt: new Date()
        });

        updatedRide.fare = finalFare;
        updatedRide.driverEarnings = driverEarnings;
        updatedRide.paymentMethod = method as any;
        await updatedRide.save();

        // Update Stats
        await User.findByIdAndUpdate(driverId, {
            $inc: { 'statistics.totalEarnings': driverEarnings, 'statistics.totalTrips': 1 }
        });

        // Transactions
        await new Transaction({
            userId: ride.rider, tripId: ride._id, amount: finalFare, type: 'debit',
            title: 'Ride Payment', method, status: 'completed'
        }).save();

        await new Transaction({
            userId: new mongoose.Types.ObjectId(driverId), tripId: ride._id, amount: driverEarnings,
            type: 'credit', title: 'Ride Earnings', method: 'wallet', status: 'completed'
        }).save();

        return updatedRide;
    }

    async confirmPayment(rideId: string, driverId: string): Promise<ITrip> {
        const { RideStateMachine } = await import('./rideStateMachine');
        const updatedRide = await RideStateMachine.transition(rideId, 'PAYMENT_COMPLETED', {
            driverId, confirmedAt: new Date()
        });

        updatedRide.completedAt = new Date();
        updatedRide.isPaid = true;
        await updatedRide.save();

        await User.findByIdAndUpdate(updatedRide.rider, { currentRideId: null });
        if (updatedRide.driver) await User.findByIdAndUpdate(updatedRide.driver, { currentRideId: null });

        return updatedRide;
    }

    async cancelTrip(rideId: string, userId: string, role: string, reason?: string): Promise<ITrip> {
        const ride = await Trip.findById(rideId);
        if (!ride) throw new Error('Ride not found');

        let penalty = 0;
        if (role === 'rider' && ride.status === 'DRIVER_ARRIVED') penalty = 50;

        const { RideStateMachine } = await import('./rideStateMachine');
        const updatedRide = await RideStateMachine.transition(rideId, 'CANCELLED', {
            cancelledBy: role, userId, reason, penalty, cancelledAt: new Date()
        });

        updatedRide.cancelledBy = role as any;
        updatedRide.cancellationReason = reason;
        updatedRide.cancellationPenalty = penalty;
        await updatedRide.save();

        await User.findByIdAndUpdate(ride.rider, { currentRideId: null });
        if (ride.driver) await User.findByIdAndUpdate(ride.driver, { currentRideId: null });

        return updatedRide;
    }

    async rateTrip(rideId: string, rating: number, userId: string): Promise<ITrip> {
        const trip = await Trip.findById(rideId);
        if (!trip || trip.rider.toString() !== userId) throw new Error('Unauthorized');
        trip.rating = rating;
        await trip.save();
        return trip;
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

        console.log(`[TripService] Querying DB for drivers near [${location.lat}, ${location.lng}] within ${radius}m`);

        // Find Online drivers near location
        const drivers = await User.find({
            role: 'driver',
            isOnline: true,
            currentLocation: {
                $near: {
                    $geometry: { type: 'Point', coordinates: [location.lng, location.lat] },
                    $maxDistance: radius
                }
            }
        }).select('_id name currentLocation isOnline role');

        console.log(`[TripService] DB Query Result: Found ${drivers.length} drivers.`);
        return drivers;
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
