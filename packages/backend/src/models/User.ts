import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  password?: string; // Alias for compatibility
  role: 'RIDER' | 'DRIVER' | 'ADMIN';
  status: 'ACTIVE' | 'BLOCKED' | 'SUSPENDED';
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  isVerified?: boolean; // Compatibility field
  rating: number;
  totalTrips: number;
  profilePhoto?: string;
  profileImage?: string; // Alias for compatibility
  isDeleted: boolean;
  isOnline: boolean; // Keeping this for socket heartbeats
  currentRideId?: string;
  walletBalance: number;
  savedPlaces: any[];
  paymentMethods: any[];
  vehicles: string[];
  location?: { type: string, coordinates: number[] };
  currentLocation?: { type: string, coordinates: number[] }; // Alias for compatibility
  createdAt: Date;
  updatedAt: Date;
  // Populated fields
  driverProfile?: any;
  riderProfile?: any;
  // Statistics for tripService update
  statistics?: {
    totalEarnings: number;
    totalTrips: number;
  };
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true, select: false },
  password: { type: String, select: false }, // Alias field
  role: { type: String, enum: ['RIDER', 'DRIVER', 'ADMIN'], required: true, index: true },
  status: { type: String, enum: ['ACTIVE', 'BLOCKED', 'SUSPENDED'], default: 'ACTIVE', index: true },
  verificationStatus: { type: String, enum: ['PENDING', 'VERIFIED', 'REJECTED'], default: 'PENDING', index: true },
  isVerified: { type: Boolean, default: false },
  rating: { type: Number, default: 0.0 },
  totalTrips: { type: Number, default: 0 },
  profilePhoto: { type: String },
  profileImage: { type: String }, // Alias
  isDeleted: { type: Boolean, default: false, index: true },
  isOnline: { type: Boolean, default: false },
  currentRideId: { type: String },
  walletBalance: { type: Number, default: 0 },
  savedPlaces: { type: Schema.Types.Mixed, default: [] },
  paymentMethods: { type: Schema.Types.Mixed, default: [] },
  vehicles: { type: [String], default: [] },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  },
  statistics: {
    totalEarnings: { type: Number, default: 0 },
    totalTrips: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

UserSchema.index({ location: '2dsphere' });

// Sync aliases
UserSchema.pre('save', function () {
  if (this.currentLocation && !this.location) {
    this.location = {
      type: 'Point',
      coordinates: [this.currentLocation.coordinates[0], this.currentLocation.coordinates[1]]
    };
  }
  if (this.password && !this.passwordHash) {
    this.passwordHash = this.password;
  } else if (this.passwordHash && !this.password) {
    this.password = this.passwordHash;
  }

  if (this.profileImage && !this.profilePhoto) {
    this.profilePhoto = this.profileImage;
  } else if (this.profilePhoto && !this.profileImage) {
    this.profileImage = this.profilePhoto;
  }
});

// Virtuals for backward compatibility
UserSchema.virtual('currentLocation').get(function () {
  if (this.location && this.location.coordinates) {
    return {
      lat: this.location.coordinates[1],
      lng: this.location.coordinates[0]
    };
  }
  return null;
});

// Virtual population for Profiles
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

UserSchema.set('toObject', { virtuals: true });
UserSchema.set('toJSON', { virtuals: true });

export default mongoose.model<IUser>('User', UserSchema);
