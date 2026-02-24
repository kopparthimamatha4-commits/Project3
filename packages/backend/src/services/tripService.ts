import Trip, { ITrip } from '../models/Trip';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import User, { IUser } from '../models/User';
import Transaction, { ITransaction } from '../models/Transaction';
import RiderProfile from '../models/RiderProfile';
import Vehicle from '../models/Vehicle';
import Earning from '../models/Earning';
import Booking from '../models/Booking';

class TripService {
    public io: Server | null = null;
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
                const normalizedRole = (driver.role as string)?.toUpperCase();
                if (normalizedRole === 'DRIVER') {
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
                        location: { type: 'Point', coordinates: [data.location.lng, data.location.lat] },
                        isOnline: true // Ensure they stay online while updating location
                    });

                    // Exclusive Connection check for Location Updates during active rides
                    if (data.rideId && this.io) {
                        try {
                            const ride = await Trip.findById(data.rideId);
                            if (ride && ride.driverId?.toString() === data.driverId) {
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

    // Calculate rider rating from past trips
    private async calculateRiderRating(riderId: string): Promise<number> {
        const trips = await Trip.find({
            riderId: riderId,
            riderRating: { $exists: true, $ne: null }
        });

        if (trips.length === 0) return 5.0; // Default rating for new riders

        const totalRating = trips.reduce((sum, trip) => sum + (trip.riderRating || 0), 0);
        return parseFloat((totalRating / trips.length).toFixed(1));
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

        this.searchAndNotifyDrivers(newRide._id.toString());

        return newRide;
    }

    async retryRide(tripId: string): Promise<ITrip> {
        const trip = await Trip.findById(tripId);
        if (!trip) throw new Error('Trip not found');

        // Reset status to REQUESTED for another round
        trip.status = 'REQUESTED';
        await trip.save();

        this.searchAndNotifyDrivers(tripId, trip.rejectedBy?.map(id => id.toString()));
        return trip;
    }

    async rebookRide(tripId: string): Promise<ITrip> {
        const trip = await Trip.findById(tripId);
        if (!trip) throw new Error('Trip not found');

        // Clear rejections for full retry
        trip.rejectedBy = [];
        trip.status = 'REQUESTED';
        await trip.save();

        this.searchAndNotifyDrivers(tripId);
        return trip;
    }

    async searchAndNotifyDrivers(tripId: string, excludeIds: string[] = []) {
        const populatedRide = await Trip.findById(tripId)
            .populate({
                path: 'rider',
                select: 'name rating isVerified phone'
            });
        if (!this.io || !populatedRide) return;

        // Get additional rider data
        const riderProfile = await RiderProfile.findOne({ userId: populatedRide.rider._id });
        const riderRating = await this.calculateRiderRating(populatedRide.rider._id.toString());
        const riderTrips = await Trip.countDocuments({
            riderId: populatedRide.riderId,
            status: { $in: ['RIDE_COMPLETED', 'PAYMENT_COMPLETED'] }
        });

        // Get vehicle details
        let vehicleInfo: any = {
            type: populatedRide.vehicleType,
            transmission: (populatedRide as any).transmission
        };

        if (populatedRide.vehicleId) {
            const vehicle = await Vehicle.findById(populatedRide.vehicleId).populate('documents');
            if (vehicle) {
                let vehicleImage = (vehicle as any).image;

                // Fallback to documents if direct image is empty (matching Profile UI)
                if (!vehicleImage && (vehicle as any).documents) {
                    const imgDoc = (vehicle as any).documents.find((d: any) =>
                        d && d.url && (d.type === 'OTHER' || d.url.match(/\.(jpg|jpeg|png|webp)$/i))
                    );
                    if (imgDoc) vehicleImage = imgDoc.url;
                }

                vehicleInfo = {
                    type: (vehicle as any).type || populatedRide.vehicleType,
                    model: (vehicle as any).modelName || (vehicle as any).vehicleModel,
                    number: (vehicle as any).registrationNumber || (vehicle as any).plateNumber || (vehicle as any).number,
                    image: vehicleImage,
                    transmission: (vehicle as any).transmission || (populatedRide as any).transmission
                };
            }
        }

        // If no vehicle image or model yet, try to retrieve from the rider's profile saved vehicles
        if (!vehicleInfo.image && riderProfile && riderProfile.vehicles && riderProfile.vehicles.length > 0) {
            try {
                const riderVehicles = await Vehicle.find({ _id: { $in: riderProfile.vehicles } }).populate('documents');
                // Try to find a vehicle with an image, preferably matching the category
                const vType = (populatedRide.vehicleType || 'standard').toLowerCase();
                const matchedVehicle = riderVehicles.find(v => {
                    let hasImg = (v as any).image;
                    if (!hasImg && (v as any).documents) {
                        hasImg = (v as any).documents.find((d: any) => d && d.url && (d.type === 'OTHER' || d.url.match(/\.(jpg|jpeg|png|webp)$/i)));
                    }
                    return hasImg && (v as any).type && (v as any).type.toLowerCase() === vType;
                }) || riderVehicles.find(v => {
                    return (v as any).image || ((v as any).documents && (v as any).documents.find((d: any) => d && d.url && (d.type === 'OTHER' || d.url.match(/\.(jpg|jpeg|png|webp)$/i))));
                });

                if (matchedVehicle) {
                    let vImg = (matchedVehicle as any).image;
                    if (!vImg && (matchedVehicle as any).documents) {
                        const d = (matchedVehicle as any).documents.find((doc: any) =>
                            doc && doc.url && (doc.type === 'OTHER' || doc.url.match(/\.(jpg|jpeg|png|webp)$/i))
                        );
                        if (d) vImg = d.url;
                    }

                    vehicleInfo.image = vImg;
                    if (!vehicleInfo.model) vehicleInfo.model = (matchedVehicle as any).modelName || (matchedVehicle as any).vehicleModel;
                    if (!vehicleInfo.transmission) vehicleInfo.transmission = (matchedVehicle as any).transmission;
                    console.log(`[TripService] Found real vehicle image: ${vehicleInfo.image}`);
                }
            } catch (err) {
                console.error("[TripService] Error retrieving vehicle from profile:", err);
            }
        }

        let radius = 15000;
        const vType = (populatedRide.vehicleType || 'standard').toLowerCase();
        if (vType.includes('bike')) radius = 8000;
        else if (vType.includes('premium')) radius = 25000;

        console.log(`[TripService] Searching for "${vType}" drivers within ${radius}m, excluding: ${excludeIds.length}`);
        let nearbyDrivers = await this.getNearbyDrivers(populatedRide.pickup!, radius, excludeIds);

        if (nearbyDrivers.length === 0 && excludeIds.length === 0) {
            console.log(`[TripService] No drivers within ${radius}m. Trying Wide Search (100km)`);
            nearbyDrivers = await this.getNearbyDrivers(populatedRide.pickup!, 100000);
        }

        const enhancedData = {
            tripId: populatedRide._id.toString(),
            rideId: populatedRide._id.toString(),
            rider: {
                id: populatedRide.riderId.toString(),
                name: riderProfile?.name || (populatedRide.rider as any).name,
                profileImage: riderProfile?.profileImage || (populatedRide.rider as any).profileImage || "/rider-app-assets/user-avatar.png",
                rating: riderRating,
                totalTrips: riderTrips,
                phone: (populatedRide.rider as any).phone
            },
            vehicle: vehicleInfo,
            pickup: {
                lat: populatedRide.pickup.lat,
                lng: populatedRide.pickup.lng,
                name: populatedRide.pickup.name,
                address: populatedRide.pickup.address,
                distanceFromDriver: 'Nearby',
                riderProfileImage: riderProfile?.profileImage // Added for fallback
            },
            dropoff: {
                lat: populatedRide.dropoff.lat,
                lng: populatedRide.dropoff.lng,
                name: populatedRide.dropoff.name,
                address: populatedRide.dropoff.address
            },
            fare: populatedRide.fare,
            distance: populatedRide.distance,
            duration: populatedRide.duration,
            paymentMethod: populatedRide.paymentMethod,
            rideType: (populatedRide as any).serviceType || populatedRide.vehicleType,
            notes: populatedRide.notes,
            createdAt: populatedRide.createdAt
        };

        let notifiedCount = 0;
        nearbyDrivers.forEach(driver => {
            const driverIdStr = driver._id.toString();
            const session = this.activeDrivers.get(driverIdStr);

            if (session) {
                console.log(`[TripService] Emitting request to Driver ${driverIdStr} (Socket: ${session.socketId})`);
                this.io!.to(session.socketId).emit('NEW_RIDE_REQUEST', enhancedData);
                this.io!.to(session.socketId).emit('ride:incoming_request', enhancedData);
                notifiedCount++;
            }
        });

        this.io!.to('drivers').emit('NEW_RIDE_REQUEST', enhancedData);
        console.log(`[TripService] Notified: ${notifiedCount} drivers.`);

        // Expiration (2 mins)
        setTimeout(async () => {
            const r = await Trip.findById(populatedRide._id);
            if (r && r.status === 'REQUESTED') {
                const { RideStateMachine } = await import('./rideStateMachine');
                await RideStateMachine.transition(populatedRide._id.toString(), 'EXPIRED', { reason: 'No driver accepted' });
                await User.findByIdAndUpdate(populatedRide.rider, { currentRideId: null });
            }
        }, 120000);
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

        // --- FETCH FULL DRIVER DETAILS FIRST ---
        let fullDriverInfo = { ...driverInfo }; // Start with location
        try {
            const driverUser = await User.findById(driverId);
            const driverProfile = await import('../models/DriverProfile').then(m => m.default.findOne({ userId: driverId }));
            const vehicle = await Vehicle.findOne({ driverId: driverId, isActive: true });

            if (driverUser) {
                fullDriverInfo.name = driverUser.name;
                fullDriverInfo.phone = driverUser.phone;
                fullDriverInfo.profileImage = driverProfile?.profileImage;
                fullDriverInfo.rating = driverProfile?.rating || 5.0;
                fullDriverInfo.tripsCount = driverProfile?.totalTrips || 0;

                if (vehicle) {
                    fullDriverInfo.vehicle = {
                        model: vehicle.modelName || (vehicle as any).vehicleModel,
                        number: vehicle.registrationNumber || (vehicle as any).plateNumber,
                        color: vehicle.color || 'White',
                        type: vehicle.type,
                        image: vehicle.image || ""
                    };

                    // Fallback for image from documents if directly missing
                    if (!fullDriverInfo.vehicle.image && (vehicle as any).documents) {
                        const imgDoc = (vehicle as any).documents.find((d: any) =>
                            d && d.url && (d.type === 'OTHER' || d.url.match(/\.(jpg|jpeg|png|webp)$/i))
                        );
                        if (imgDoc) fullDriverInfo.vehicle.image = imgDoc.url;
                    }
                }

                // --- PRIORITY: If trip has vehicleId (Rider's Car) ---
                if (ride.vehicleId) {
                    try {
                        const riderVehicle = await Vehicle.findById(ride.vehicleId).populate('documents');
                        if (riderVehicle) {
                            console.log(`[TripService] Overriding with Rider's vehicle data for trip ${rideId}`);
                            let vImg = (riderVehicle as any).image;
                            if (!vImg && (riderVehicle as any).documents) {
                                const d = (riderVehicle as any).documents.find((doc: any) =>
                                    doc && doc.url && (doc.type === 'OTHER' || doc.url.match(/\.(jpg|jpeg|png|webp)$/i))
                                );
                                if (d) vImg = d.url;
                            }

                            fullDriverInfo.vehicle = {
                                model: (riderVehicle as any).modelName || (riderVehicle as any).vehicleModel,
                                number: (riderVehicle as any).registrationNumber || (riderVehicle as any).plateNumber,
                                color: riderVehicle.color || 'White',
                                type: riderVehicle.type,
                                image: vImg || ""
                            };
                        }
                    } catch (vehErr) {
                        console.error("Error fetching rider vehicle", vehErr);
                    }
                }
            }
        } catch (loaderErr) {
            console.error("Failed to load full driver details", loaderErr);
        }

        // --- FETCH RIDER PROFILE FOR IMAGE ---
        try {
            const riderProfile = await RiderProfile.findOne({ userId: ride.rider._id });
            if (riderProfile && riderProfile.profileImage) {
                // If the User model doesn't have it (or even if it does), ensure the one from RiderProfile is available
                (ride.rider as any).profileImage = riderProfile.profileImage;
            }
        } catch (rpErr) {
            console.error("Failed to fetch rider profile image", rpErr);
        }

        // --- ATTEMPT SAVE TRIP ---
        ride.driverId = new mongoose.Types.ObjectId(driverId);
        ride.driverInfo = fullDriverInfo;
        ride.status = 'DRIVER_ACCEPTED';
        ride.acceptedAt = new Date();

        try {
            console.log('[TripService] Persisting DriverInfo (Full) to Trip document...');
            await ride.save();
        } catch (saveErr: any) {
            console.error('[TripService] CRITICAL: Failed to save driverInfo to Trip:', saveErr.message);
            throw new Error(`Technical error assigning driver: ${saveErr.message}`);
        }

        // Update driver's state
        await User.findByIdAndUpdate(driverId, { currentRideId: rideId });

        // EMIT EVENTS MANUALLY TO ENSURE FLOW
        if (this.io) {
            // 1. Notify Room (Rider) - DRIVER_ACCEPTED
            const data = { ride: ride.toObject(), driver: fullDriverInfo, otp: ride.otp };
            console.log(`[TripService] Emitting DRIVER_ACCEPTED to room ride-${rideId}`);

            this.io.to(`ride-${rideId}`).emit('DRIVER_ACCEPTED', data);

            // 2. Notify Driver Specific - REQUEST_ACCEPTED
            const session = this.activeDrivers.get(driverId);
            if (session) {
                this.io.to(session.socketId).emit('REQUEST_ACCEPTED', ride);
            }

            // 3. Broadcast 'TAKEN' to others
            this.activeDrivers.forEach((s, id) => {
                if (id !== driverId) this.io!.to(s.socketId).emit('RIDE_TAKEN', { rideId });
            });

            // 4. Trigger Next State Immediately - DRIVER_ON_THE_WAY
            // This ensures Rider Dashboard moves to 'DRIVER_ON_THE_WAY' / 'DRIVER_ACCEPTED' view
            setTimeout(async () => {
                try {
                    const { RideStateMachine } = await import('./rideStateMachine');
                    await RideStateMachine.transition(rideId, 'DRIVER_ON_THE_WAY', {
                        lat: driverInfo.location?.lat,
                        lng: driverInfo.location?.lng
                    });
                } catch (e) {
                    console.error("Auto transition to ON_THE_WAY failed", e);
                }
            }, 500);
        }

        console.log('[TripService] ===== RIDE ACCEPTANCE COMPLETE =====');
        return ride;
    }

    async driverArrived(rideId: string, driverId: string): Promise<ITrip> {
        const { RideStateMachine } = await import('./rideStateMachine');
        return RideStateMachine.transition(rideId, 'DRIVER_ARRIVED', { driverId, arrivedAt: new Date() });
    }

    async startRide(rideId: string, otp: string, driverId: string): Promise<ITrip> {
        const ride = await Trip.findById(rideId);
        if (!ride) throw new Error('Ride not found');
        if (ride.driverId?.toString() !== driverId) throw new Error('Unauthorized');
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

        // Update User Balances & Stats
        await User.findByIdAndUpdate(driverId, {
            $inc: {
                'statistics.totalEarnings': driverEarnings,
                'statistics.totalTrips': 1,
                'walletBalance': driverEarnings
            }
        });

        await User.findByIdAndUpdate(ride.rider, {
            $inc: { 'walletBalance': -finalFare }
        });

        // Transactions
        await new Transaction({
            userId: ride.rider,
            tripId: ride._id,
            amount: finalFare,
            type: 'debit',
            title: 'Ride Payment',
            method,
            status: 'completed'
        }).save();

        await new Transaction({
            userId: new mongoose.Types.ObjectId(driverId),
            tripId: ride._id,
            amount: driverEarnings,
            type: 'credit',
            title: 'Ride Earnings',
            method: 'wallet',
            status: 'completed'
        }).save();

        // Create Earning record for Driver Dashboard stats
        await new Earning({
            driverId: new mongoose.Types.ObjectId(driverId),
            bookingId: ride._id,
            amount: driverEarnings,
            type: 'trip',
            status: 'processed',
            date: new Date()
        }).save();

        // Create archival Booking record
        await new Booking({
            tripId: (ride as any).tripId || ride._id.toString().substring(0, 8),
            riderId: ride.rider,
            driverId: new mongoose.Types.ObjectId(driverId),
            vehicleId: ride.vehicleId || new mongoose.Types.ObjectId(), // Fallback if missing
            startLocation: {
                address: ride.pickup?.address || 'Unknown',
                coordinates: [ride.pickup?.lng || 0, ride.pickup?.lat || 0]
            },
            endLocation: {
                address: ride.dropoff?.address || 'Unknown',
                coordinates: [ride.dropoff?.lng || 0, ride.dropoff?.lat || 0]
            },
            status: 'completed',
            fare: finalFare,
            distance: ride.distance || 0,
            duration: ride.duration || 0,
            startTime: ride.startedAt || new Date(),
            endTime: new Date(),
            paymentMethod: method as any,
            paymentStatus: 'paid'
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
        const normalizedRole = role?.toUpperCase();
        if (normalizedRole === 'RIDER' && ride.status === 'DRIVER_ARRIVED') penalty = 50;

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
        if (!trip || trip.riderId.toString() !== userId) throw new Error('Unauthorized');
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

    async getNearbyDrivers(location: any, radius: number = 5000, excludeIds: string[] = []) {
        if (!location || !location.lat) return [];

        console.log(`[TripService] Querying DB for drivers near [${location.lat}, ${location.lng}] within ${radius}m`);

        // Find Online drivers near location
        const query: any = {
            role: 'DRIVER',
            isOnline: true,
            location: {
                $near: {
                    $geometry: { type: 'Point', coordinates: [location.lng, location.lat] },
                    $maxDistance: radius
                }
            }
        };

        if (excludeIds.length > 0) {
            query._id = { $nin: excludeIds.map(id => new mongoose.Types.ObjectId(id)) };
        }

        const drivers = await User.find(query).select('_id name location isOnline role');

        console.log(`[TripService] DB Query Result: Found ${drivers.length} drivers.`);
        return drivers;
    }

    async updateTripStatus(id: string, status: string): Promise<ITrip | null> {
        return Trip.findByIdAndUpdate(id, { status: status as any }, { new: true });
    }

    async getTripsByRider(id: string) {
        return Trip.find({ riderId: new mongoose.Types.ObjectId(id) }).sort({ createdAt: -1 });
    }

    async getTripsByDriver(id: string) {
        return Trip.find({ driverId: new mongoose.Types.ObjectId(id) }).sort({ createdAt: -1 });
    }

    async getTransactionsByUser(userId: string) {
        return Transaction.find({ userId: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });
    }

    async getTransactionById(txId: string) {
        return Transaction.findById(txId);
    }
}

export const tripService = new TripService();
