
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

    status: 'requested' | 'accepted' | 'arrived' | 'in_progress' | 'completed' | 'cancelled';

    fare: number;
    distance: number; // km
    duration: number; // mins

    startTime?: Date;
    endTime?: Date;

    paymentMethod: 'cash' | 'online' | 'wallet';
    paymentStatus: 'pending' | 'paid' | 'failed';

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
        enum: ['requested', 'accepted', 'arrived', 'in_progress', 'completed', 'cancelled'],
        default: 'requested',
        index: true
    },

    fare: { type: Number, default: 0 },
    distance: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },

    startTime: Date,
    endTime: Date,

    paymentMethod: { type: String, enum: ['cash', 'online', 'wallet'], default: 'cash' },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },

    rating: Number,
    review: String
}, {
    timestamps: true,
    collection: 'bookings' // Merged Bookings & TripHistory as per request they overlap
});

export default mongoose.model<IBooking>('Booking', BookingSchema);
