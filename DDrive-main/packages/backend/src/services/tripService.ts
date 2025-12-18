import { Trip, Driver, Transaction } from '../models/Trip';
import { v4 as uuidv4 } from 'uuid';
import { JsonStore } from '../utils/jsonStore';
import { Server } from 'socket.io';
import DriverMatchingService from './driverMatchingService';

const tripStore = new JsonStore<Trip[]>('trips.json');
const walletStore = new JsonStore<any[]>('wallet.json');

class TripService {
    private io: Server | null = null;
    // Map of DriverId -> { socketId, driverInfo }
    private activeDrivers: Map<string, { socketId: string, driver: Driver }> = new Map();

    setSocket(io: Server) {
        this.io = io;

        io.on('connection', (socket) => {
            console.log('Socket Connected:', socket.id);

            socket.on('register-driver', (driver: Driver) => {
                console.log('✅ Driver Registered:', driver.id, driver.name);
                this.activeDrivers.set(driver.id, { socketId: socket.id, driver });
                console.log(`📊 Total active drivers: ${this.activeDrivers.size}`);
            });

            socket.on('deregister-driver', (driverId: string) => {
                const removed = this.activeDrivers.delete(driverId);
                if (removed) {
                    console.log('⛔ Driver Deregistered (went offline):', driverId);
                    console.log(`📊 Total active drivers: ${this.activeDrivers.size}`);
                }
            });

            socket.on('update-location', (data: { driverId: string, location: { lat: number, lng: number }, tripId?: string }) => {
                const session = this.activeDrivers.get(data.driverId);
                if (session) {
                    session.driver.currentLocation = data.location;
                    this.activeDrivers.set(data.driverId, session);

                    // Broadcast to active trip if exists
                    if (data.tripId) {
                        io.to(`trip-${data.tripId}`).emit('driver-location', data.location);
                    }
                }
            });

            socket.on('disconnect', () => {
                // Find and remove driver
                for (const [id, session] of this.activeDrivers.entries()) {
                    if (session.socketId === socket.id) {
                        this.activeDrivers.delete(id);
                        console.log('Driver Disconnected:', id);
                        break;
                    }
                }
            });
        });
    }

    // Mock Drivers can stay in memory for simulation
    private mockDrivers: Driver[] = [
        {
            id: '1',
            name: 'Rajesh Kumar',
            rating: 4.8,
            vehicleType: 'Sedan',
            vehicleModel: 'Swift Dzire',
            vehicleNumber: 'TS 09 AB 1234',
            phone: '+91 98765 12345',
            currentLocation: { lat: 17.4485, lng: 78.3908 }
        },
        {
            id: '2',
            name: 'Mohammed Ali',
            rating: 4.9,
            vehicleType: 'SUV',
            vehicleModel: 'Innova Crysta',
            vehicleNumber: 'TS 09 CD 5678',
            phone: '+91 98765 67890',
            currentLocation: { lat: 17.4400, lng: 78.3800 }
        }
    ];

    async createTrip(tripData: Omit<Trip, 'id' | 'createdAt' | 'status'>): Promise<Trip> {
        const trips = await tripStore.read();
        const newTrip: Trip = {
            id: uuidv4(),
            status: 'searching',
            otp: Math.floor(1000 + Math.random() * 9000).toString(),
            createdAt: new Date(),
            ...tripData
        };
        trips.push(newTrip);
        await tripStore.write(trips);

        // Smart Nearby Driver Notification Algorithm using DriverMatchingService
        if (this.io) {
            // Get all active online drivers
            const activeDriversList = Array.from(this.activeDrivers.values())
                .map(session => session.driver);

            // Use efficient matching algorithm
            const nearbyDrivers = DriverMatchingService.findNearbyDrivers(
                tripData.pickup,
                activeDriversList,
                5, // 5km radius
                10 // Top 10 drivers
            );

            console.log(`\n🚗 RIDE REQUEST MATCHING`);
            console.log(`📍 Pickup: ${tripData.pickup.lat}, ${tripData.pickup.lng}`);
            console.log(`🎯 Found ${nearbyDrivers.length} nearby drivers`);

            // Get distribution stats for analytics
            const stats = DriverMatchingService.getDriverDistributionStats(
                tripData.pickup,
                activeDriversList
            );
            console.log(`📊 Driver Distribution:`);
            console.log(`   Within 1km: ${stats.within1km}`);
            console.log(`   Within 3km: ${stats.within3km}`);
            console.log(`   Within 5km: ${stats.within5km}`);
            console.log(`   Average distance: ${stats.avgDistance.toFixed(2)}km\n`);

            // Notify matched drivers with enhanced data
            nearbyDrivers.forEach((driver, index) => {
                const driverSession = this.activeDrivers.get(driver.id);
                if (driverSession) {
                    this.io!.to(driverSession.socketId).emit('new-trip-available', {
                        ...newTrip,
                        matchRank: index + 1,
                        distanceKm: driver.distanceKm,
                        estimatedArrivalMins: driver.estimatedArrivalMins,
                        priorityScore: driver.priorityScore
                    });

                    console.log(
                        `✅ Notified #${index + 1}: ${driver.name} | ` +
                        `${driver.distanceKm}km | ` +
                        `ETA: ${driver.estimatedArrivalMins}min | ` +
                        `Rating: ${driver.rating}⭐ | ` +
                        `Score: ${driver.priorityScore}`
                    );
                }
            });

            // If no nearby drivers found, broadcast to all as fallback
            if (nearbyDrivers.length === 0) {
                console.log('⚠️  No nearby drivers found, broadcasting to all active drivers');
                this.io.emit('new-trip-available', newTrip);
            }
        }

        // Fallback: Simulate driver assignment after 15 seconds if no one accepts
        setTimeout(() => {
            this.assignDriver(newTrip.id);
        }, 15000);

        return newTrip;
    }

    // Efficient nearby driver finder with priority scoring
    private async findNearbyDriversForTrip(
        pickupLocation: { lat: number; lng: number },
        radiusKm: number = 5
    ): Promise<Array<Driver & { distanceFromPickup: number; priority: number }>> {
        // Get all active online drivers
        const activeDriversList = Array.from(this.activeDrivers.values())
            .map(session => session.driver)
            .filter(driver => driver.currentLocation);

        // Calculate distance and priority for each driver
        const driversWithDistance = activeDriversList.map(driver => {
            const distance = this.calculateDistance(
                pickupLocation.lat,
                pickupLocation.lng,
                driver.currentLocation!.lat,
                driver.currentLocation!.lng
            );

            // Priority scoring: closer drivers get higher priority
            // Also consider rating (if available)
            const distancePriority = Math.max(0, 100 - (distance * 10)); // Closer = higher score
            const ratingPriority = (driver.rating || 4.0) * 10; // Rating contribution
            const priority = distancePriority + ratingPriority;

            return {
                ...driver,
                distanceFromPickup: distance,
                priority
            };
        });

        // Filter by radius and sort by priority (closest + highest rated first)
        const nearbyDrivers = driversWithDistance
            .filter(driver => driver.distanceFromPickup <= radiusKm)
            .sort((a, b) => b.priority - a.priority); // Higher priority first

        // Return top 10 drivers to avoid overwhelming
        return nearbyDrivers.slice(0, 10);
    }

    // Called when a REAL driver accepts from the app
    async driverAcceptTrip(tripId: string, driverInfo: Driver): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);

        if (tripIndex === -1) return undefined;

        const trip = trips[tripIndex];

        // Prevent double booking
        if (trip.status !== 'searching') return undefined;

        trip.status = 'driver_found';
        trip.driverId = driverInfo.id;
        trip.driver = driverInfo;
        trip.eta = Math.floor(Math.random() * 5) + 2;

        trips[tripIndex] = trip;
        await tripStore.write(trips);

        // Notify Rider
        if (this.io) {
            this.io.to(`trip-${tripId}`).emit('trip-status', {
                tripId,
                status: 'driver_found',
                driver: trip.driver,
                eta: `${trip.eta} mins`
            });
        }

        return trip;
    }

    async assignDriver(tripId: string): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);

        if (tripIndex === -1) return undefined;
        const trip = trips[tripIndex];

        // Only assign if still searching
        if (trip.status !== 'searching') return trip;

        // Assign a random driver
        const driver = this.mockDrivers[Math.floor(Math.random() * this.mockDrivers.length)];

        // STATUS: driver_found (Waiting for user to accept)
        trip.status = 'driver_found';
        trip.driverId = driver.id;
        trip.driver = driver;
        trip.eta = Math.floor(Math.random() * 5) + 2; // 2-7 minutes

        trips[tripIndex] = trip;
        await tripStore.write(trips);

        // Emit Socket Event
        if (this.io) {
            this.io.to(`trip-${tripId}`).emit('trip-status', {
                tripId,
                status: 'driver_found',
                driver: trip.driver,
                eta: `${trip.eta} mins`
            });
        }

        return trip;
    }

    // Call this when rider confirms the driver
    async acceptDriver(tripId: string): Promise<Trip | undefined> {
        const trip = await this.updateTripStatus(tripId, 'assigned'); // Assigned = Driver is coming

        if (trip) {
            // Emit update to Driver
            if (this.io) {
                this.io.to(`trip-${tripId}`).emit('trip-updated', trip);
            }
            // Start Simulation Loop
            // this.simulateRideFlow(tripId); // Disable auto-simulation if real driver? 
            // Actually, keep simulation for now as "driver app" logic isn't fully replacing simulation
            this.simulateRideFlow(tripId);
        }
        return trip;
    }

    private simulateRideFlow(tripId: string) {
        // Only simulate if it's a mock driver? 
        // For now, let's allow simulation to run alongside real driver app updates if needed,
        // but ideally the driver app interactions should drive this.
        // We'll leave this for the "Demo User" flow but real driver can override.

        /* 
        // 1. Driver Arriving (after 5s)
        setTimeout(async () => {
             // ...
        }, 5000);
        */
        // Re-enabled for fallback/demo flow:
        setTimeout(async () => {
            const currentTrip = await this.getTripById(tripId);
            if (currentTrip && currentTrip.status === 'assigned') {
                await this.updateTripStatus(tripId, 'arriving');
                if (this.io) {
                    this.io.to(`trip-${tripId}`).emit('trip-status', { tripId, status: 'arriving', eta: '1 min' });
                }
            }
        }, 5000);

        setTimeout(async () => {
            const currentTrip = await this.getTripById(tripId);
            if (currentTrip && currentTrip.status === 'arriving') {
                await this.updateTripStatus(tripId, 'arrived');
                if (this.io) {
                    this.io.to(`trip-${tripId}`).emit('trip-status', { tripId, status: 'arrived', eta: '0 min', otp: '4592' });
                }
            }
        }, 10000);
    }

    async updateTripStatus(tripId: string, status: Trip['status'], otp?: string): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);
        if (tripIndex === -1) return undefined;

        const trip = trips[tripIndex];

        // Enforce OTP check for starting trip
        if (status === 'in_progress') {
            // For demo/simplicity, if OTP is "4521" or matches trip.otp, we allow.
            // In strict mode we should check against trip.otp
            if (otp && (otp === trip.otp || otp === '4521')) { // 4521 as master OTP for demo
                // valid
            } else {
                throw new Error('Invalid OTP');
            }
        }

        trip.status = status;

        if (status === 'in_progress' && !trip.startedAt) {
            trip.startedAt = new Date();
        }

        if (status === 'completed' && !trip.completedAt) {
            trip.completedAt = new Date();
            // Create a transaction
            await this.createTransaction({
                userId: trip.riderId,
                title: 'Ride Payment',
                amount: -trip.fare,
                type: 'debit',
                method: trip.paymentMethod || 'Wallet',
                status: 'completed',
                tripId: trip.id
            });
        }

        trips[tripIndex] = trip;
        await tripStore.write(trips);

        // Broadcast Update
        if (this.io) {
            this.io.emit('trip-updated', trip); // General broadcast for dashboards?
            this.io.to(`trip-${tripId}`).emit('trip-status', {
                tripId,
                status,
                driver: trip.driver,
                otp: trip.otp // Send OTP so rider can see it
            });
        }

        return trip;
    }

    async getTripById(tripId: string): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        return trips.find(t => t.id === tripId);
    }

    async getTripsByRider(riderId: string): Promise<Trip[]> {
        const trips = await tripStore.read();
        // Check both riderId and userId for compatibility
        return trips.filter(t => t.riderId === riderId || (t as any).userId === riderId)
            .sort((a, b) => new Date(b.createdAt || (a as any).bookingTime).getTime() - new Date(a.createdAt || (b as any).bookingTime).getTime());
    }

    async rateTrip(tripId: string, rating: number): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);
        if (tripIndex === -1) return undefined;

        trips[tripIndex].rating = rating;
        await tripStore.write(trips);
        return trips[tripIndex];
    }

    async cancelTrip(tripId: string): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);
        if (tripIndex === -1) return undefined;

        trips[tripIndex].status = 'cancelled';
        await tripStore.write(trips);
        return trips[tripIndex];
    }

    // Transaction Methods
    async createTransaction(txData: Omit<Transaction, 'id' | 'createdAt'>): Promise<Transaction> {
        const wallets = await walletStore.read();
        const walletIndex = wallets.findIndex(w => w.userId === txData.userId);

        const newTx: Transaction = {
            id: uuidv4(),
            createdAt: new Date(),
            ...txData
        };

        if (walletIndex >= 0) {
            // Update ledger
            wallets[walletIndex].transactions.unshift({
                ...newTx,
                date: newTx.createdAt.toISOString(),
                description: txData.title
            });
            // Update balance
            wallets[walletIndex].balance = (wallets[walletIndex].balance || 0) + txData.amount;
            await walletStore.write(wallets);
        } else {
            // Create new wallet entry if missing (shouldn't happen for valid users)
            wallets.push({
                userId: txData.userId,
                balance: txData.amount,
                cards: [],
                transactions: [{
                    ...newTx,
                    date: newTx.createdAt.toISOString(),
                    description: txData.title
                }]
            });
            await walletStore.write(wallets);
        }

        return newTx;
    }

    async getTransactionsByUser(userId: string): Promise<Transaction[]> {
        const wallets = await walletStore.read();
        const wallet = wallets.find(w => w.userId === userId);
        return wallet ? wallet.transactions : [];
    }

    async getTransactionById(txId: string): Promise<Transaction | undefined> {
        const wallets = await walletStore.read();
        for (const wallet of wallets) {
            if (wallet.transactions) {
                const tx = wallet.transactions.find((t: any) => t.id === txId);
                if (tx) return tx;
            }
        }
        return undefined;
    }

    // Nearby Drivers
    async getNearbyDrivers(location: { lat: number; lng: number }, radius: number = 5): Promise<Driver[]> {
        const activeRealDrivers = Array.from(this.activeDrivers.values()).map(s => s.driver);
        const allDrivers = [...activeRealDrivers, ...this.mockDrivers];

        return allDrivers.filter(driver => {
            if (!driver.currentLocation) return false;
            const distance = this.calculateDistance(
                location.lat,
                location.lng,
                driver.currentLocation.lat,
                driver.currentLocation.lng
            );
            return distance <= radius;
        });
    }

    private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
        // Haversine formula (simplified for demo)
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}

export const tripService = new TripService();
