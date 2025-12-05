import { Trip, Driver, Transaction } from '../models/Trip';
import { v4 as uuidv4 } from 'uuid';

class TripService {
    private trips: Trip[] = [];
    private transactions: Transaction[] = [];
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
        const newTrip: Trip = {
            id: uuidv4(),
            status: 'searching',
            createdAt: new Date(),
            ...tripData
        };
        this.trips.push(newTrip);

        // Simulate driver assignment after 2 seconds
        setTimeout(() => {
            this.assignDriver(newTrip.id);
        }, 2000);

        return newTrip;
    }

    async assignDriver(tripId: string): Promise<Trip | undefined> {
        const trip = this.trips.find(t => t.id === tripId);
        if (!trip) return undefined;

        // Assign a random driver
        const driver = this.mockDrivers[Math.floor(Math.random() * this.mockDrivers.length)];
        trip.status = 'assigned';
        trip.driverId = driver.id;
        trip.driver = driver;
        trip.eta = Math.floor(Math.random() * 10) + 5; // 5-15 minutes

        return trip;
    }

    async updateTripStatus(tripId: string, status: Trip['status']): Promise<Trip | undefined> {
        const trip = this.trips.find(t => t.id === tripId);
        if (!trip) return undefined;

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

        return trip;
    }

    async getTripById(tripId: string): Promise<Trip | undefined> {
        return this.trips.find(t => t.id === tripId);
    }

    async getTripsByRider(riderId: string): Promise<Trip[]> {
        return this.trips.filter(t => t.riderId === riderId);
    }

    async rateTrip(tripId: string, rating: number): Promise<Trip | undefined> {
        const trip = this.trips.find(t => t.id === tripId);
        if (!trip) return undefined;

        trip.rating = rating;
        return trip;
    }

    async cancelTrip(tripId: string): Promise<Trip | undefined> {
        const trip = this.trips.find(t => t.id === tripId);
        if (!trip) return undefined;

        trip.status = 'cancelled';
        return trip;
    }

    // Transaction Methods
    async createTransaction(txData: Omit<Transaction, 'id' | 'createdAt'>): Promise<Transaction> {
        const newTx: Transaction = {
            id: uuidv4(),
            createdAt: new Date(),
            ...txData
        };
        this.transactions.push(newTx);
        return newTx;
    }

    async getTransactionsByUser(userId: string): Promise<Transaction[]> {
        return this.transactions.filter(t => t.userId === userId);
    }

    async getTransactionById(txId: string): Promise<Transaction | undefined> {
        return this.transactions.find(t => t.id === txId);
    }

    // Nearby Drivers
    async getNearbyDrivers(location: { lat: number; lng: number }, radius: number = 5): Promise<Driver[]> {
        // Simple mock: return all drivers within a certain distance
        return this.mockDrivers.filter(driver => {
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
