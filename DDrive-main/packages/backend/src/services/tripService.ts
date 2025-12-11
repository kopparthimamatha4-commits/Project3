import { Trip, Driver, Transaction } from '../models/Trip';
import { v4 as uuidv4 } from 'uuid';

class TripService {
    private trips: Trip[] = [
        {
            id: 'trip_1001',
            riderId: '1',
            driverId: '1',
            status: 'completed',
            createdAt: new Date('2024-12-11T10:30:00'),
            pickup: { lat: 17.4435, lng: 78.3772, name: 'Hitech City', address: 'Hitech City, Hyderabad, Telangana' },
            dropoff: { lat: 17.4311, lng: 78.4112, name: 'Jubilee Hills', address: 'Jubilee Hills, Hyderabad, Telangana' },
            vehicleType: 'Sedan',
            fare: 250,
            distance: 12,
            duration: 45,
            driver: {
                id: '1', name: 'Rajesh Kumar', rating: 4.8, vehicleType: 'Sedan', vehicleModel: 'Swift Dzire', vehicleNumber: 'TS 09 AB 1234', phone: '+91 98765 12345'
            }
        },
        {
            id: 'trip_1002',
            riderId: '1',
            driverId: '2',
            status: 'completed',
            createdAt: new Date('2024-12-10T18:15:00'),
            pickup: { lat: 17.4401, lng: 78.3489, name: 'Gachibowli', address: 'Gachibowli, Hyderabad, Telangana' },
            dropoff: { lat: 17.4483, lng: 78.3915, name: 'Madhapur', address: 'Madhapur, Hyderabad, Telangana' },
            vehicleType: 'Sedan',
            fare: 180,
            distance: 8,
            duration: 30,
            driver: {
                id: '2', name: 'Mohammed Ali', rating: 4.9, vehicleType: 'SUV', vehicleModel: 'Honda City', vehicleNumber: 'TS 09 CD 5678', phone: '+91 98765 67890'
            }
        },
        {
            id: 'trip_1003',
            riderId: '1',
            status: 'cancelled',
            createdAt: new Date('2024-11-28T09:00:00'),
            pickup: { lat: 17.4399, lng: 78.4983, name: 'Secunderabad', address: 'Secunderabad Station, Telangana' },
            dropoff: { lat: 17.4126, lng: 78.4398, name: 'Banjara Hills', address: 'Banjara Hills, Hyderabad' },
            vehicleType: 'SUV',
            fare: 320,
            distance: 0,
            duration: 0
        },
        {
            id: 'trip_1004',
            riderId: '1',
            driverId: '3',
            status: 'completed',
            createdAt: new Date('2024-11-25T14:45:00'),
            pickup: { lat: 17.2403, lng: 78.4294, name: 'Airport', address: 'RGIA Airport, Hyderabad' },
            dropoff: { lat: 17.4401, lng: 78.3489, name: 'Gachibowli', address: 'Gachibowli, Hyderabad' },
            vehicleType: 'SUV',
            fare: 850,
            distance: 35,
            duration: 75,
            driver: {
                id: '3', name: 'Sai Krishna', rating: 5.0, vehicleType: 'SUV', vehicleModel: 'Ertiga', vehicleNumber: 'TS 08 EF 9012', phone: '+91 99887 76655'
            }
        },
        {
            id: 'trip_1005',
            riderId: '1',
            driverId: '4',
            status: 'completed',
            createdAt: new Date('2024-11-20T08:15:00'),
            pickup: { lat: 17.4622, lng: 78.3569, name: 'Kondapur', address: 'Kondapur, Hyderabad' },
            dropoff: { lat: 17.4435, lng: 78.3772, name: 'Hitech City', address: 'Hitech City, Hyderabad' },
            vehicleType: 'Auto',
            fare: 150,
            distance: 5,
            duration: 20,
            driver: {
                id: '4', name: 'Ravi Teja', rating: 4.7, vehicleType: 'Auto', vehicleModel: 'Bajaj RE', vehicleNumber: 'TS 07 GH 3456', phone: '+91 91234 56789'
            }
        }
    ];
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
