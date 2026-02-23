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
    location?: { type: string, coordinates: number[] };
  };
  dropoff: {
    lat: number;
    lng: number;
    address: string;
    name?: string;
    location?: { type: string, coordinates: number[] };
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
  cancelledBy?: 'RIDER' | 'DRIVER' | 'SYSTEM';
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
    name: { type: String },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    }
  },
  dropoff: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, required: true },
    name: { type: String },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true }
    }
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
  cancelledBy: { type: String, enum: ['RIDER', 'DRIVER', 'SYSTEM'] },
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

// Sync location coordinates with lat/lng
TripSchema.pre('save', function() {
  if (this.pickup && this.pickup.lat && this.pickup.lng) {
    this.pickup.location = {
      type: 'Point',
      coordinates: [this.pickup.lng, this.pickup.lat]
    };
  }
  if (this.dropoff && this.dropoff.lat && this.dropoff.lng) {
    this.dropoff.location = {
      type: 'Point',
      coordinates: [this.dropoff.lng, this.dropoff.lat]
    };
  }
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
TripSchema.index({ 'pickup.location': '2dsphere' });
TripSchema.index({ 'dropoff.location': '2dsphere' });
TripSchema.index({ riderId: 1 });
TripSchema.index({ driverId: 1 });
TripSchema.index({ status: 1 });
TripSchema.index({ idempotencyKey: 1 }, { unique: true });
TripSchema.index({ isDeleted: 1 });
TripSchema.index({ createdAt: 1 });

export default mongoose.model<ITrip>('Trip', TripSchema);
