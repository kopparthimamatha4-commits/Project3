
import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
    tripId: string; // Friendly ID (e.g. TRIP-123)
    riderId: mongoose.Types.ObjectId;
    driverId?: mongoose.Types.ObjectId;
    vehicleId: mongoose.Types.ObjectId; // Rider's vehicle being driven

    startLocation: {
        address: string;
        coordinates: [number, number]; // [lng, lat]
    };
    endLocation: {
        address: string;
        coordinates: [number, number];
    };

    status: 'REQUESTED' | 'ACCEPTED' | 'ARRIVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

    fare: number;
    distance: number; // km
    duration: number; // mins

    startTime?: Date;
    endTime?: Date;

    paymentMethod: 'CASH' | 'ONLINE' | 'WALLET';
    paymentStatus: 'PENDING' | 'PAID' | 'FAILED';

    rating?: number;
    review?: string;
}

const BookingSchema = new Schema<IBooking>({
    tripId: { type: String, unique: true, required: true },
    riderId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    driverId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },

    startLocation: {
        address: { type: String, required: true },
        coordinates: { type: [Number], required: true }
    },
    endLocation: {
        address: { type: String, required: true },
        coordinates: { type: [Number], required: true }
    },

    status: {
        type: String,
        enum: ['REQUESTED', 'ACCEPTED', 'ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'],
        default: 'REQUESTED',
        index: true
    },

    fare: { type: Number, default: 0 },
    distance: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },

    startTime: Date,
    endTime: Date,

    paymentMethod: { type: String, enum: ['CASH', 'ONLINE', 'WALLET'], default: 'CASH' },
    paymentStatus: { type: String, enum: ['PENDING', 'PAID', 'FAILED'], default: 'PENDING' },

    rating: Number,
    review: String
}, {
    timestamps: true,
    collection: 'bookings' // Merged Bookings & TripHistory as per request they overlap
});

export default mongoose.model<IBooking>('Booking', BookingSchema);
