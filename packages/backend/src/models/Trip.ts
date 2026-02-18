import mongoose, { Document, Schema } from 'mongoose';

export interface ILocation {
    lat: number;
    lng: number;
    name: string;
    address: string;
}

export interface ITimeline {
    status: string;
    timestamp: Date;
    metadata?: any;
}

export interface ITrip extends Document {
    rider: mongoose.Types.ObjectId;
    driver?: mongoose.Types.ObjectId;
    driverInfo?: any;
    pickup: ILocation;
    dropoff: ILocation;
    stops?: ILocation[];
    status:
    | 'REQUESTED'
    | 'DRIVER_ACCEPTED'
    | 'DRIVER_ON_THE_WAY'
    | 'DRIVER_ARRIVED'
    | 'RIDE_STARTED'
    | 'ARRIVED_AT_DESTINATION'
    | 'RIDE_COMPLETED'
    | 'PAYMENT_COMPLETED'
    | 'CANCELLED'
    | 'EXPIRED';
    vehicleType: string;
    fare: number;
    finalFare?: number;
    isPaid: boolean;
    distance: number;
    duration: number; // in mins
    actualDistance?: number;
    actualDuration?: number;
    otp?: string;
    notes?: string;
    transmission?: string;
    cancelledBy?: 'rider' | 'driver' | 'admin';
    cancellationReason?: string;
    cancellationPenalty?: number;
    cancelledAt?: Date;
    rating?: number;
    review?: string;
    riderRating?: number;
    driverRating?: number;
    paymentMethod?: 'cash' | 'online' | 'wallet';
    paymentStatus?: 'pending' | 'completed' | 'failed';
    fareDetails?: {
        baseFare: number;
        distanceFare: number;
        timeFare: number;
        waitingFare?: number;
        surgeMultiplier: number;
        trafficLevel?: 'low' | 'moderate' | 'high';
        weatherCondition?: 'clear' | 'rain' | 'storm';
        totalAmount: number;
    };
    serviceType?: string;
    vehicleId?: mongoose.Types.ObjectId;
    rejectedBy?: mongoose.Types.ObjectId[];
    driverEarnings?: number;
    timeline: ITimeline[];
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
    driverInfo: {
        name: String,
        vehicle: { type: Schema.Types.Mixed },
        phone: { type: String },
        rating: { type: Number },
        image: { type: String }
    },
    pickup: { type: LocationSchema, required: true },
    dropoff: { type: LocationSchema, required: true },
    stops: [LocationSchema],
    status: {
        type: String,
        enum: [
            'REQUESTED',
            'DRIVER_ACCEPTED',
            'DRIVER_ON_THE_WAY',
            'DRIVER_ARRIVED',
            'RIDE_STARTED',
            'ARRIVED_AT_DESTINATION',
            'RIDE_COMPLETED',
            'PAYMENT_COMPLETED',
            'CANCELLED',
            'EXPIRED'
        ],
        default: 'REQUESTED'
    },
    isPaid: { type: Boolean, default: false },
    vehicleType: { type: String, required: true },
    fare: { type: Number, required: true },
    finalFare: { type: Number },
    distance: { type: Number },
    duration: { type: Number },
    actualDistance: { type: Number },
    actualDuration: { type: Number },
    otp: { type: String },
    notes: { type: String },
    transmission: { type: String },

    // Cancellation
    cancelledBy: { type: String, enum: ['rider', 'driver', 'admin'] },
    cancellationReason: { type: String },
    cancellationPenalty: { type: Number },
    cancelledAt: { type: Date },

    // Ratings
    rating: { type: Number },
    review: { type: String },
    riderRating: { type: Number },
    driverRating: { type: Number },

    // Payment
    paymentMethod: { type: String, default: 'cash' },
    paymentStatus: { type: String, default: 'pending' },
    serviceType: { type: String },
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
    rejectedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    fareDetails: {
        baseFare: { type: Number },
        distanceFare: { type: Number },
        timeFare: { type: Number },
        waitingFare: { type: Number },
        surgeMultiplier: { type: Number, default: 1.0 },
        trafficLevel: { type: String, enum: ['low', 'moderate', 'high'] },
        weatherCondition: { type: String, enum: ['clear', 'rain', 'storm'] },
        totalAmount: { type: Number }
    },
    driverEarnings: { type: Number },

    // Timeline tracking
    timeline: [{
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        metadata: Schema.Types.Mixed
    }],

    startedAt: { type: Date },
    completedAt: { type: Date }
}, {
    timestamps: true
});

// Indexes for fast querying
TripSchema.index({ rider: 1, createdAt: -1 });
TripSchema.index({ driver: 1, createdAt: -1 });
TripSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model<ITrip>('Trip', TripSchema);
