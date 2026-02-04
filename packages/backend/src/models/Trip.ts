import mongoose, { Document, Schema } from 'mongoose';

export interface ILocation {
    lat: number;
    lng: number;
    name: string;
    address: string;
}

export interface ITrip extends Document {
    rider: mongoose.Types.ObjectId;
    driver?: mongoose.Types.ObjectId;
    pickup: ILocation;
    dropoff: ILocation;
    status: 'searching' | 'driver_found' | 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'completed' | 'cancelled';
    vehicleType: string;
    fare: number;
    distance: number; // in km
    duration: number; // in mins
    otp?: string;
    cancelledBy?: 'rider' | 'driver' | 'admin';
    cancelReason?: string;
    rating?: number;
    review?: string;
    paymentMethod?: 'cash' | 'online' | 'wallet';
    paymentStatus?: 'pending' | 'completed' | 'failed';
    createdAt: Date;
    updatedAt: Date;
    startedAt?: Date;
    completedAt?: Date;
}

const LocationSchema = new Schema({
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    name: { type: String },
    address: { type: String }
});

const TripSchema = new Schema<ITrip>({
    rider: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    driver: { type: Schema.Types.ObjectId, ref: 'User' },
    pickup: { type: LocationSchema, required: true },
    dropoff: { type: LocationSchema, required: true },
    status: {
        type: String,
        enum: ['searching', 'driver_found', 'assigned', 'arriving', 'arrived', 'in_progress', 'completed', 'cancelled'],
        default: 'searching'
    },
    vehicleType: { type: String, required: true },
    fare: { type: Number, required: true },
    distance: { type: Number },
    duration: { type: Number },
    otp: { type: String },

    // Outcome
    rating: { type: Number },
    review: { type: String },
    cancelledBy: { type: String, enum: ['rider', 'driver', 'admin'] },
    cancelReason: { type: String },

    paymentMethod: { type: String, default: 'cash' },
    paymentStatus: { type: String, default: 'pending' },
    startedAt: { type: Date },
    completedAt: { type: Date }
}, {
    timestamps: true
});

// Indexes for fast querying history
TripSchema.index({ rider: 1, createdAt: -1 });
TripSchema.index({ driver: 1, createdAt: -1 });

export default mongoose.model<ITrip>('Trip', TripSchema);
