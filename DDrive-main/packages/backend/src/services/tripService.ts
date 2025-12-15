import { Trip, Driver, Transaction } from '../models/Trip';
import { v4 as uuidv4 } from 'uuid';
import { JsonStore } from '../utils/jsonStore';

const tripStore = new JsonStore<Trip[]>('trips.json');
const walletStore = new JsonStore<any[]>('wallet.json');

class TripService {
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
            createdAt: new Date(),
            ...tripData
        };
        trips.push(newTrip);
        await tripStore.write(trips);

        // Simulate driver assignment after 2 seconds
        setTimeout(() => {
            this.assignDriver(newTrip.id);
        }, 2000);

        return newTrip;
    }

    async assignDriver(tripId: string): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);

        if (tripIndex === -1) return undefined;
        const trip = trips[tripIndex];

        // Assign a random driver
        const driver = this.mockDrivers[Math.floor(Math.random() * this.mockDrivers.length)];
        trip.status = 'assigned';
        trip.driverId = driver.id;
        trip.driver = driver;
        trip.eta = Math.floor(Math.random() * 10) + 5; // 5-15 minutes

        trips[tripIndex] = trip;
        await tripStore.write(trips);
        return trip;
    }

    async updateTripStatus(tripId: string, status: Trip['status']): Promise<Trip | undefined> {
        const trips = await tripStore.read();
        const tripIndex = trips.findIndex(t => t.id === tripId);
        if (tripIndex === -1) return undefined;

        const trip = trips[tripIndex];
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
