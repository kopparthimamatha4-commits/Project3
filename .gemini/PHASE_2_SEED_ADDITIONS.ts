// Phase 2: Additional Seed Data
// This file contains the additional trips, transactions, and data to be added to seed_mvp.ts

/*
ADD THIS CODE AFTER LINE 393 (after Trip 2 creation) in seed_mvp.ts

Replace the line:
    console.log('✅ Trips Created');

With all the code below:
*/

// Trip 3: Completed (Rider 1 + Driver 2)
const trip3Date = new Date();
trip3Date.setDate(trip3Date.getDate() - 7);
const trip3Id = new mongoose.Types.ObjectId();
await Trip.create({
    _id: trip3Id,
    rider: rider1Id,
    driver: driver2Id,
    pickup: { lat: 17.4401, lng: 78.3489, name: 'Office', address: 'Tech Park' },
    dropoff: { lat: 17.4485, lng: 78.3846, name: 'Home', address: 'Madhapur' },
    status: 'completed',
    vehicleType: 'sedan',
    fare: 380,
    distance: 11,
    duration: 40,
    rating: 4,
    paymentMethod: 'upi',
    paymentStatus: 'completed',
    createdAt: trip3Date,
    startedAt: new Date(trip3Date.getTime() + 1000 * 60 * 5),
    completedAt: new Date(trip3Date.getTime() + 1000 * 60 * 45)
} as any);

await Transaction.create({
    userId: rider1Id,
    tripId: trip3Id,
    amount: 380,
    type: 'debit',
    title: 'Trip Payment',
    description: 'UPI payment for trip',
    method: 'upi',
    status: 'completed',
    createdAt: new Date(trip3Date.getTime() + 1000 * 60 * 45)
} as any);

// Trip 4-10: More trips for Rider 1
const rider1TripsData = [
    { days: 10, fare: 650, distance: 18, duration: 55, driver: driver1Id, rating: 5 },
    { days: 12, fare: 320, distance: 9, duration: 35, driver: driver2Id, rating: 4 },
    { days: 15, fare: 480, distance: 14, duration: 48, driver: driver1Id, rating: 5 },
    { days: 18, fare: 290, distance: 8, duration: 30, driver: driver2Id, rating: 4 },
    { days: 21, fare: 550, distance: 16, duration: 52, driver: driver1Id, rating: 5 },
    { days: 25, fare: 410, distance: 12, duration: 42, driver: driver2Id, rating: 4 },
    { days: 28, fare: 380, distance: 11, duration: 40, driver: driver1Id, rating: 5 }
];

for (const tripData of rider1TripsData) {
    const tripDate = new Date();
    tripDate.setDate(tripDate.getDate() - tripData.days);
    const tripId = new mongoose.Types.ObjectId();

    await Trip.create({
        _id: tripId,
        rider: rider1Id,
        driver: tripData.driver,
        pickup: { lat: 17.4485, lng: 78.3846, name: 'Home', address: 'Madhapur' },
        dropoff: { lat: 17.4401, lng: 78.3489, name: 'Office', address: 'Gachibowli' },
        status: 'completed',
        vehicleType: 'sedan',
        fare: tripData.fare,
        distance: tripData.distance,
        duration: tripData.duration,
        rating: tripData.rating,
        paymentMethod: 'upi',
        paymentStatus: 'completed',
        createdAt: tripDate,
        startedAt: new Date(tripDate.getTime() + 1000 * 60 * 5),
        completedAt: new Date(tripDate.getTime() + 1000 * 60 * (5 + tripData.duration))
    } as any);

    await Transaction.create({
        userId: rider1Id,
        tripId: tripId,
        amount: tripData.fare,
        type: 'debit',
        title: 'Trip Payment',
        description: 'UPI payment for trip',
        method: 'upi',
        status: 'completed',
        createdAt: new Date(tripDate.getTime() + 1000 * 60 * (5 + tripData.duration))
    } as any);
}

// Trips for Rider 2 (10 trips)
const rider2TripsData = [
    { days: 1, fare: 420, distance: 13, duration: 45, driver: driver1Id, rating: 5, status: 'completed' },
    { days: 3, fare: 380, distance: 11, duration: 40, driver: driver2Id, rating: 4, status: 'completed' },
    { days: 6, fare: 520, distance: 15, duration: 50, driver: driver1Id, rating: 5, status: 'completed' },
    { days: 9, fare: 0, distance: 0, duration: 0, driver: null, rating: 0, status: 'cancelled' },
    { days: 11, fare: 350, distance: 10, duration: 38, driver: driver2Id, rating: 4, status: 'completed' },
    { days: 14, fare: 480, distance: 14, duration: 48, driver: driver1Id, rating: 5, status: 'completed' },
    { days: 17, fare: 410, distance: 12, duration: 42, driver: driver2Id, rating: 4, status: 'completed' },
    { days: 20, fare: 0, distance: 0, duration: 0, driver: null, rating: 0, status: 'cancelled' },
    { days: 23, fare: 390, distance: 11, duration: 41, driver: driver1Id, rating: 5, status: 'completed' },
    { days: 26, fare: 450, distance: 13, duration: 46, driver: driver2Id, rating: 4, status: 'completed' }
];

for (const tripData of rider2TripsData) {
    const tripDate = new Date();
    tripDate.setDate(tripDate.getDate() - tripData.days);
    const tripId = new mongoose.Types.ObjectId();

    if (tripData.status === 'completed') {
        await Trip.create({
            _id: tripId,
            rider: rider2Id,
            driver: tripData.driver,
            pickup: { lat: 17.4326, lng: 78.4071, name: 'Home', address: 'Jubilee Hills' },
            dropoff: { lat: 17.4401, lng: 78.3489, name: 'Destination', address: 'Gachibowli' },
            status: 'completed',
            vehicleType: 'suv',
            fare: tripData.fare,
            distance: tripData.distance,
            duration: tripData.duration,
            rating: tripData.rating,
            paymentMethod: 'card',
            paymentStatus: 'completed',
            createdAt: tripDate,
            startedAt: new Date(tripDate.getTime() + 1000 * 60 * 5),
            completedAt: new Date(tripDate.getTime() + 1000 * 60 * (5 + tripData.duration))
        } as any);

        await Transaction.create({
            userId: rider2Id,
            tripId: tripId,
            amount: tripData.fare,
            type: 'debit',
            title: 'Trip Payment',
            description: 'Card payment for trip',
            method: 'card',
            status: 'completed',
            createdAt: new Date(tripDate.getTime() + 1000 * 60 * (5 + tripData.duration))
        } as any);
    } else {
        await Trip.create({
            _id: tripId,
            rider: rider2Id,
            pickup: { lat: 17.4326, lng: 78.4071, name: 'Home', address: 'Jubilee Hills' },
            dropoff: { lat: 17.4401, lng: 78.3489, name: 'Destination', address: 'Gachibowli' },
            status: 'cancelled',
            cancelledBy: 'rider',
            cancelReason: 'Changed plans',
            vehicleType: 'suv',
            fare: 0,
            distance: 0,
            duration: 0,
            paymentMethod: 'card',
            createdAt: tripDate
        } as any);
    }
}

// Wallet Transactions for Riders
const walletDate1 = new Date();
walletDate1.setDate(walletDate1.getDate() - 30);
await Transaction.create({
    userId: rider1Id,
    amount: 1000,
    type: 'credit',
    title: 'Wallet Recharge',
    description: 'Added money to wallet',
    method: 'upi',
    status: 'completed',
    createdAt: walletDate1
} as any);

const walletDate2 = new Date();
walletDate2.setDate(walletDate2.getDate() - 20);
await Transaction.create({
    userId: rider2Id,
    amount: 1500,
    type: 'credit',
    title: 'Wallet Recharge',
    description: 'Added money to wallet',
    method: 'card',
    status: 'completed',
    createdAt: walletDate2
} as any);

// Refund transactions
const refundDate = new Date();
refundDate.setDate(refundDate.getDate() - 5);
await Transaction.create({
    userId: rider1Id,
    amount: 50,
    type: 'credit',
    title: 'Refund',
    description: 'Cancellation refund',
    method: 'wallet',
    status: 'completed',
    createdAt: refundDate
} as any);

// More saved locations for Rider 1
const gymLocationId = new mongoose.Types.ObjectId();
await Location.create({
    _id: gymLocationId,
    userId: rider1Id,
    name: 'Gym',
    address: 'Fitness First, Banjara Hills, Hyderabad',
    coordinates: { lat: 17.4239, lng: 78.4738 },
    type: 'other'
} as any);

// Update Rider 1 profile with new location
await RiderProfile.findOneAndUpdate(
    { userId: rider1Id },
    { $push: { savedLocations: gymLocationId } }
);

// More saved locations for Rider 2
const mallLocationId = new mongoose.Types.ObjectId();
await Location.create({
    _id: mallLocationId,
    userId: rider2Id,
    name: 'Inorbit Mall',
    address: 'Inorbit Mall, Madhapur, Hyderabad',
    coordinates: { lat: 17.4326, lng: 78.3871 },
    type: 'other'
} as any);

const airportLocationId = new mongoose.Types.ObjectId();
await Location.create({
    _id: airportLocationId,
    userId: rider2Id,
    name: 'Airport',
    address: 'Rajiv Gandhi International Airport, Shamshabad',
    coordinates: { lat: 17.2403, lng: 78.4294 },
    type: 'other'
} as any);

// Update Rider 2 profile with new locations
await RiderProfile.findOneAndUpdate(
    { userId: rider2Id },
    { $push: { savedLocations: { $each: [mallLocationId, airportLocationId] } } }
);

console.log('✅ Trips, Transactions, and Locations Created');
