import { Server, Socket } from 'socket.io';
import Trip from '../models/Trip';
import RiderProfile from '../models/RiderProfile';
import DriverProfile from '../models/DriverProfile';
import User from '../models/User';

interface OnlineDriver {
    userId: string;
    socketId: string;
    location: {
        lat: number;
        lng: number;
    };
    vehicleType: string;
    rating: number;
}

// Store online drivers in memory (in production, use Redis)
const onlineDrivers = new Map<string, OnlineDriver>();

// Calculate distance between two points (Haversine formula)
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// Calculate rider rating from past trips
const calculateRiderRating = async (riderId: string): Promise<number> => {
    const trips = await Trip.find({
        rider: riderId,
        riderRating: { $exists: true, $ne: null }
    });

    if (trips.length === 0) return 5.0; // Default rating for new riders

    const totalRating = trips.reduce((sum, trip) => sum + (trip.riderRating || 0), 0);
    return parseFloat((totalRating / trips.length).toFixed(1));
};

export const setupTripSockets = (io: Server) => {
    io.on('connection', (socket: Socket) => {
        console.log(`[TripSocket] Client connected: ${socket.id}`);

        // Driver goes online
        socket.on('driver:online', async (data: {
            userId: string;
            location: { lat: number; lng: number };
            vehicleType: string;
        }) => {
            try {
                const driverProfile = await DriverProfile.findOne({ userId: data.userId });
                if (!driverProfile) {
                    socket.emit('error', { message: 'Driver profile not found' });
                    return;
                }

                onlineDrivers.set(data.userId, {
                    userId: data.userId,
                    socketId: socket.id,
                    location: data.location,
                    vehicleType: data.vehicleType,
                    rating: driverProfile.rating || 5.0
                });

                console.log(`[TripSocket] Driver ${data.userId} is now online`);
                socket.emit('driver:status', { status: 'online' });
            } catch (error) {
                console.error('[TripSocket] Driver online error:', error);
                socket.emit('error', { message: 'Failed to go online' });
            }
        });

        // Driver goes offline
        socket.on('driver:offline', (data: { userId: string }) => {
            onlineDrivers.delete(data.userId);
            console.log(`[TripSocket] Driver ${data.userId} is now offline`);
            socket.emit('driver:status', { status: 'offline' });
        });

        // Update driver location
        socket.on('driver:location_update', (data: {
            userId: string;
            location: { lat: number; lng: number };
        }) => {
            const driver = onlineDrivers.get(data.userId);
            if (driver) {
                driver.location = data.location;
                onlineDrivers.set(data.userId, driver);
            }
        });

        // New trip created - find and notify driver
        socket.on('trip:created', async (tripId: string) => {
            try {
                console.log(`[TripSocket] New trip created: ${tripId}`);

                // Get trip details with rider populated
                const trip = await Trip.findById(tripId).populate('rider').populate('vehicleId');
                if (!trip) {
                    console.error(`[TripSocket] Trip not found: ${tripId}`);
                    return;
                }

                // Get rider profile
                const riderProfile = await RiderProfile.findOne({ userId: trip.rider });
                if (!riderProfile) {
                    console.error(`[TripSocket] Rider profile not found for trip: ${tripId}`);
                    return;
                }

                // Get rider user info
                const riderUser = await User.findById(trip.rider);
                if (!riderUser) {
                    console.error(`[TripSocket] Rider user not found for trip: ${tripId}`);
                    return;
                }

                // Calculate rider rating
                const riderRating = await calculateRiderRating(trip.rider.toString());

                // Count rider's total trips
                const riderTrips = await Trip.countDocuments({
                    rider: trip.rider,
                    status: { $in: ['RIDE_COMPLETED', 'PAYMENT_COMPLETED'] }
                });

                // Get vehicle details if vehicleId exists
                let vehicleInfo: any = {
                    type: trip.vehicleType,
                    transmission: trip.transmission
                };

                if (trip.vehicleId) {
                    const Vehicle = require('../models/Vehicle').default;
                    const vehicle = await Vehicle.findById(trip.vehicleId);
                    if (vehicle) {
                        vehicleInfo = {
                            type: vehicle.type || trip.vehicleType,
                            model: vehicle.modelName || vehicle.vehicleModel,
                            number: vehicle.registrationNumber || vehicle.plateNumber || vehicle.number,
                            image: vehicle.image,
                            transmission: vehicle.transmission || trip.transmission
                        };
                    }
                }

                // Find online drivers matching vehicle type and within range
                const availableDrivers: Array<OnlineDriver & { distance: number }> = [];

                onlineDrivers.forEach((driver) => {
                    // Check vehicle type match
                    if (driver.vehicleType.toLowerCase() === trip.vehicleType.toLowerCase()) {
                        // Calculate distance from driver to pickup
                        const distance = calculateDistance(
                            driver.location.lat,
                            driver.location.lng,
                            trip.pickup.lat,
                            trip.pickup.lng
                        );

                        // Only include drivers within 10km
                        if (distance <= 10) {
                            availableDrivers.push({ ...driver, distance });
                        }
                    }
                });

                if (availableDrivers.length === 0) {
                    console.log(`[TripSocket] No available drivers for trip: ${tripId}`);
                    socket.emit('trip:no_drivers', { tripId });
                    return;
                }

                // Sort by distance (closest first)
                availableDrivers.sort((a, b) => a.distance - b.distance);

                // Prepare request data with complete rider and vehicle info
                const requestData = {
                    tripId: trip._id.toString(),
                    rider: {
                        id: trip.rider._id.toString(),
                        name: riderProfile.name,
                        profileImage: riderProfile.profileImage || "/rider-app-assets/user-avatar.png", // Exact path from database
                        rating: riderRating,
                        totalTrips: riderTrips,
                        phone: riderUser.phone
                    },
                    vehicle: vehicleInfo,
                    pickup: {
                        lat: trip.pickup.lat,
                        lng: trip.pickup.lng,
                        name: trip.pickup.name,
                        address: trip.pickup.address,
                        distanceFromDriver: `${availableDrivers[0].distance.toFixed(1)} km`
                    },
                    dropoff: {
                        lat: trip.dropoff.lat,
                        lng: trip.dropoff.lng,
                        name: trip.dropoff.name,
                        address: trip.dropoff.address
                    },
                    fare: trip.fare,
                    distance: trip.distance,
                    duration: trip.duration,
                    paymentMethod: trip.paymentMethod,
                    rideType: trip.serviceType,
                    notes: trip.notes,
                    createdAt: trip.createdAt
                };

                // Send to closest driver
                const selectedDriver = availableDrivers[0];
                console.log(`[TripSocket] Sending request to driver ${selectedDriver.userId} (${selectedDriver.distance.toFixed(2)}km away)`);

                io.to(selectedDriver.socketId).emit('ride:incoming_request', requestData);

                // Store the driver assignment attempt
                await Trip.findByIdAndUpdate(tripId, {
                    $push: {
                        timeline: {
                            status: 'DRIVER_NOTIFIED',
                            timestamp: new Date(),
                            metadata: { driverId: selectedDriver.userId }
                        }
                    }
                });

            } catch (error) {
                console.error('[TripSocket] Trip created handler error:', error);
                socket.emit('error', { message: 'Failed to process trip request' });
            }
        });

        // Driver accepts trip
        socket.on('trip:accepted', async (data: { tripId: string; driverId: string }) => {
            try {
                console.log(`[TripSocket] Driver ${data.driverId} accepted trip ${data.tripId}`);

                const trip = await Trip.findById(data.tripId).populate('rider');
                if (!trip) {
                    socket.emit('error', { message: 'Trip not found' });
                    return;
                }

                // Notify rider
                const riderSocketId = Array.from(onlineDrivers.values())
                    .find(d => d.userId === trip.rider.toString())?.socketId;

                if (riderSocketId) {
                    io.to(riderSocketId).emit('trip:driver_accepted', {
                        tripId: data.tripId,
                        driverId: data.driverId
                    });
                }

                socket.emit('trip:accept_confirmed', { tripId: data.tripId });
            } catch (error) {
                console.error('[TripSocket] Trip accepted error:', error);
                socket.emit('error', { message: 'Failed to accept trip' });
            }
        });

        // Driver rejects trip
        socket.on('trip:rejected', async (data: { tripId: string; driverId: string }) => {
            try {
                console.log(`[TripSocket] Driver ${data.driverId} rejected trip ${data.tripId}`);

                // Add to rejectedBy list in DB
                await Trip.findByIdAndUpdate(data.tripId, {
                    $addToSet: { rejectedBy: data.driverId }
                });

                // Notify backend service to search for next driver if applicable
                // For now, we wait for rider to click Retry as per user request
            } catch (error) {
                console.error('[TripSocket] Trip rejected error:', error);
            }
        });

        // Disconnect
        socket.on('disconnect', () => {
            // Remove driver from online list
            onlineDrivers.forEach((driver, userId) => {
                if (driver.socketId === socket.id) {
                    onlineDrivers.delete(userId);
                    console.log(`[TripSocket] Driver ${userId} disconnected`);
                }
            });
        });
    });
};

export default setupTripSockets;
