import mongoose, { Schema } from 'mongoose';

export interface ITimeline {
  status: string;
  timestamp: Date;
  metadata?: any;
}

export interface ITrip extends mongoose.Document {
  riderId: mongoose.Types.ObjectId;
  driverId?: mongoose.Types.ObjectId;
  vehicleId?: mongoose.Types.ObjectId;
  vehicleType: string;
  pickup: {
    lat: number;
    lng: number;
    address: string;
    name?: string;
  };
  dropoff: {
    lat: number;
    lng: number;
    address: string;
    name?: string;
  };
  status: 'REQUESTED' | 'DRIVER_ACCEPTED' | 'ARRIVED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'EXPIRED' | 'DRIVER_ON_THE_WAY' | 'DRIVER_ARRIVED' | 'ARRIVED_AT_DESTINATION' | 'PAYMENT_COMPLETED' | 'RIDE_STARTED' | 'RIDE_COMPLETED';
  otp: string;
  fare: number;
  fareDetails: {
    baseFare: number;
    distanceFare: number;
    timeFare: number;
    waitingFare?: number;
    surgeMultiplier: number;
    trafficLevel?: string;
    weatherCondition?: string;
    totalAmount: number;
    total: number; // Added for compatibility
  };
  distance: number;
  duration: number;
  paymentMethod?: string;
  notes?: string;
  transmission?: string;
  serviceType?: string; // For compatibility
  driverInfo?: any;
  driverEarnings?: number;
  isPaid?: boolean;
  cancellationReason?: string;
  cancellationPenalty?: number;
  cancelledBy?: 'rider' | 'driver' | 'system';
  rejectedBy?: mongoose.Types.ObjectId[];
  idempotencyKey: string;
  isDeleted: boolean;
  riderRating?: number;
  driverRating?: number;
  rating?: number; // Added for compatibility
  timeline: ITimeline[];
  requestedAt: Date;
  acceptedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  // For Population compatibility
  rider?: any;
  driver?: any;
}

const TripSchema = new Schema<ITrip>({
  riderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  driverId: { type: Schema.Types.ObjectId, ref: 'User' },
  vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  vehicleType: { type: String, required: true },
  pickup: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, required: true },
    name: { type: String }
  },
  dropoff: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, required: true },
    name: { type: String }
  },
  status: {
    type: String,
    enum: [
      'REQUESTED', 'DRIVER_ACCEPTED', 'ARRIVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED',
      'EXPIRED', 'DRIVER_ON_THE_WAY', 'DRIVER_ARRIVED', 'ARRIVED_AT_DESTINATION', 'PAYMENT_COMPLETED',
      'RIDE_STARTED', 'RIDE_COMPLETED'
    ],
    default: 'REQUESTED'
  },
  otp: { type: String, required: true },
  fare: { type: Number, required: true },
  fareDetails: {
    baseFare: { type: Number },
    distanceFare: { type: Number },
    timeFare: { type: Number },
    waitingFare: { type: Number, default: 0 },
    surgeMultiplier: { type: Number, default: 1.0 },
    trafficLevel: { type: String },
    weatherCondition: { type: String },
    totalAmount: { type: Number },
    total: { type: Number }
  },
  distance: { type: Number },
  duration: { type: Number },
  paymentMethod: { type: String, enum: ['CASH', 'WALLET', 'CARD', 'UPI'], default: 'CASH' },
  notes: { type: String },
  transmission: { type: String },
  serviceType: { type: String },
  driverInfo: { type: Schema.Types.Mixed },
  driverEarnings: { type: Number },
  isPaid: { type: Boolean, default: false },
  cancellationReason: { type: String },
  cancellationPenalty: { type: Number, default: 0 },
  cancelledBy: { type: String, enum: ['rider', 'driver', 'system'] },
  rejectedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  idempotencyKey: { type: String, required: true, unique: true },
  isDeleted: { type: Boolean, default: false },
  riderRating: { type: Number },
  driverRating: { type: Number },
  timeline: [{
    status: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    metadata: Schema.Types.Mixed
  }],
  requestedAt: { type: Date, default: Date.now },
  acceptedAt: { type: Date },
  startedAt: { type: Date },
  completedAt: { type: Date },
  cancelledAt: { type: Date }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtuals for backward compatibility with population
TripSchema.virtual('rider', {
  ref: 'User',
  localField: 'riderId',
  foreignField: '_id',
  justOne: true
});

TripSchema.virtual('driver', {
  ref: 'User',
  localField: 'driverId',
  foreignField: '_id',
  justOne: true
});

// Extra Indexes
TripSchema.index({ 'pickup.lat': 1, 'pickup.lng': 1 }); // For geo-queries
TripSchema.index({ createdAt: 1 });

export default mongoose.model<ITrip>('Trip', TripSchema);
