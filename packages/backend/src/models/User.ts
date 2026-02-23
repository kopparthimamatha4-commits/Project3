import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  role: 'rider' | 'driver' | 'admin';
  name: string;
  email: string;
  phone: string;
  password?: string;
  isVerified: boolean;
  isOnline: boolean;
  currentRideId?: string;
  status: 'active' | 'inactive' | 'blocked';
  walletBalance: number;
  savedPlaces: any[];
  paymentMethods: any[];
  vehicles: string[];
  createdAt: Date;
  updatedAt: Date;
  currentLocation?: { type: string, coordinates: number[] };
  // Populated fields
  driverProfile?: any;
  riderProfile?: any;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, sparse: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['rider', 'driver', 'admin'], default: 'rider' },
  isVerified: { type: Boolean, default: false },
  isOnline: { type: Boolean, default: false },
  currentRideId: { type: String },
  walletBalance: { type: Number, default: 0 },
  savedPlaces: { type: Schema.Types.Mixed, default: [] },
  paymentMethods: { type: Schema.Types.Mixed, default: [] },
  vehicles: { type: [String], default: [] },


  currentLocation: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  },
  status: { type: String, enum: ['active', 'inactive', 'blocked'], default: 'active' }
}, {
  timestamps: true
});

UserSchema.index({ currentLocation: '2dsphere' });

// Virtual population for Profiles (since they reference User, not vice-versa)
UserSchema.virtual('riderProfile', {
  ref: 'RiderProfile',
  localField: '_id',
  foreignField: 'userId',
  justOne: true
});

UserSchema.virtual('driverProfile', {
  ref: 'DriverProfile',
  localField: '_id',
  foreignField: 'userId',
  justOne: true
});

// Ensure virtuals are included in toJSON/toObject
UserSchema.set('toObject', { virtuals: true });
UserSchema.set('toJSON', { virtuals: true });

export default mongoose.model<IUser>('User', UserSchema);
