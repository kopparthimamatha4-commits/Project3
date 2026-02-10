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
    driverInfo?: any;
    pickup: ILocation;
    dropoff: ILocation;
    stops?: ILocation[];
    status:
    | 'IDLE'
    | 'ROUTE_PREVIEW'
    | 'FARE_CONFIRM'
    | 'FINDING_DRIVER'
    | 'REQUEST_SENT'
    | 'DRIVER_ACCEPTED'
    | 'DRIVER_EN_ROUTE_TO_PICKUP'
    | 'DRIVER_ARRIVED'
    | 'OTP_VERIFIED'
    | 'RIDE_IN_PROGRESS'
    | 'ARRIVED'
    | 'PAYMENT_PENDING'
    | 'PAYMENT_CONFIRMED'
    | 'COMPLETED'
    | 'CANCELLED';
    vehicleType: string;
    fare: number;
    isPaid: boolean;
    distance: number;
    duration: number; // in mins
    otp?: string;
    cancelledBy?: 'rider' | 'driver' | 'admin';
    cancelReason?: string;
    rating?: number;
    review?: string;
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
    driverInfo: { type: Schema.Types.Mixed },
    pickup: { type: LocationSchema, required: true },
    dropoff: { type: LocationSchema, required: true },
    stops: [LocationSchema],
    status: {
        type: String,
        enum: [
            'IDLE', 'ROUTE_PREVIEW', 'FARE_CONFIRM', 'FINDING_DRIVER',
            'REQUEST_SENT', 'DRIVER_ACCEPTED', 'DRIVER_EN_ROUTE_TO_PICKUP',
            'DRIVER_ARRIVED', 'OTP_VERIFIED', 'RIDE_IN_PROGRESS',
            'ARRIVED', 'PAYMENT_PENDING', 'PAYMENT_CONFIRMED',
            'COMPLETED', 'CANCELLED'
        ],
        default: 'IDLE'
    },
    isPaid: { type: Boolean, default: false },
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
    startedAt: { type: Date },
    completedAt: { type: Date }
}, {
    timestamps: true
});

// Indexes for fast querying history
TripSchema.index({ rider: 1, createdAt: -1 });
TripSchema.index({ driver: 1, createdAt: -1 });

export default mongoose.model<ITrip>('Trip', TripSchema);
