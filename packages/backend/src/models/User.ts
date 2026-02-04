import mongoose, { Document, Schema } from 'mongoose';

// --- Interfaces (Keep existing to ensure type safety in app) ---
export interface SavedPlace {
  id?: string;
  name: string;
  address: string;
  type: 'home' | 'work' | 'other';
}

export interface Vehicle {
  id?: string;
  make: string;
  model: string;
  plate: string;
  type: string;
  color?: string;
  vehicleImage?: string;
}

export interface PaymentMethod {
  id?: string;
  type: 'upi' | 'card';
  name: string;
  detail: string;
}

// --- User Interface (Base) ---
export interface User {
  id: string; // Plain ID for JSON store
  email: string;
  phone: string;
  password?: string;
  name: string;
  role: 'rider' | 'driver' | 'admin';
  profileImage?: string;
  rating?: number;
  totalRides?: number;
  isVerified?: boolean;
  isOnline?: boolean;
  createdAt: string | Date;

  // Rider specific
  savedPlaces?: SavedPlace[];
  paymentMethods?: PaymentMethod[];

  // Driver specific
  gender?: string;
  city?: string;
  licenseNumber?: string;
  vehicleCategory?: '2w' | '4w';
  vehicleType?: string;
  vehicleModel?: string;
  vehicleNumber?: string;
  fuelType?: string;
  transmission?: string;
  experience?: string;

  // Location
  currentLocation?: {
    type: 'Point';
    coordinates: number[];
  };
  walletBalance?: number;

  // Preferences
  preferences?: {
    language?: string;
    theme?: 'light' | 'dark' | 'system';
    notifications?: boolean;
    [key: string]: any;
  };

  // For drivers having multiple vehicles
  vehicles?: Vehicle[];
}

export interface IUser extends User, Document {
  _id: any;
}

// --- Schemas ---

const SavedPlaceSchema = new Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  type: { type: String, enum: ['home', 'work', 'other'], default: 'other' }
});

const VehicleSchema = new Schema({
  make: { type: String },
  model: { type: String },
  plate: { type: String },
  type: { type: String },
  color: { type: String },
  vehicleImage: { type: String }
});

const PaymentMethodSchema = new Schema({
  type: { type: String, enum: ['upi', 'card'], required: true },
  name: { type: String, required: true },
  detail: { type: String, required: true }
});

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed
  role: { type: String, enum: ['rider', 'driver', 'admin'], default: 'rider' },
  profileImage: { type: String },

  // Stats
  rating: { type: Number, default: 5.0 },
  totalRides: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },

  // Rider Data
  savedPlaces: { type: [SavedPlaceSchema], default: [] },
  paymentMethods: { type: [PaymentMethodSchema], default: [] },

  // Driver Data (Fields are optional if role is rider)
  gender: { type: String },
  city: { type: String },
  licenseNumber: { type: String },

  // Location
  currentLocation: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: { type: [Number], default: [0, 0] }
  },

  walletBalance: { type: Number, default: 0 },

  preferences: {
    type: Schema.Types.Mixed,
    default: {}
  },

  vehicles: { type: [VehicleSchema], default: [] },

  createdAt: { type: Date, default: Date.now }
});

// Add indexes if needed
UserSchema.index({ 'currentLocation.coordinates': '2dsphere' });

const UserModel = mongoose.model<IUser>('User', UserSchema);

export default UserModel;
