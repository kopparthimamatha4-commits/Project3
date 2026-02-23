
import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
  driverId: mongoose.Types.ObjectId;
  riderId?: mongoose.Types.ObjectId; // Alias for compatibility
  vehicleNumber: string;
  registrationNumber?: string; // Alias for compatibility
  vehicleType: 'BIKE' | 'AUTO' | 'CAR' | 'SUV';
  type?: string; // Alias for compatibility
  vehicleModel: string;
  modelName?: string; // Alias for compatibility
  color: string;
  year: number;
  image?: string;
  transmission?: string; // For compatibility
  plateNumber?: string; // Alias
  number?: string; // Alias
  category?: string; // For compatibility
  documents: mongoose.Types.ObjectId[]; // Real field for compatibility
  rcStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  insuranceStatus: 'VALID' | 'EXPIRED' | 'PENDING';
  insuranceExpiry?: Date;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const VehicleSchema = new Schema<IVehicle>({
  driverId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  riderId: { type: Schema.Types.ObjectId, ref: 'User' }, // Alias for compatibility
  vehicleNumber: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
    unique: true
  },
  vehicleType: {
    type: String,
    enum: ['BIKE', 'AUTO', 'CAR', 'SUV'],
    required: true
  },
  vehicleModel: { type: String, required: true },
  color: { type: String, required: true },
  year: { type: Number, required: true },
  image: { type: String }, // Added for quick access
  transmission: { type: String }, // For compatibility
  category: { type: String }, // For compatibility
  documents: [{ type: Schema.Types.ObjectId, ref: 'Document' }], // Real field
  rcStatus: {
    type: String,
    enum: ['PENDING', 'VERIFIED', 'REJECTED'],
    default: 'PENDING'
  },
  insuranceStatus: {
    type: String,
    enum: ['VALID', 'EXPIRED', 'PENDING'],
    default: 'PENDING',
    index: true
  },
  insuranceExpiry: { type: Date },
  isActive: { type: Boolean, default: true, index: true },
  isDeleted: { type: Boolean, default: false, index: true }
}, {
  timestamps: true,
  collection: 'vehicles',
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Sync aliases
VehicleSchema.pre('save', function() {
  if (this.riderId && !this.driverId) {
    this.driverId = this.riderId;
  } else if (this.driverId && !this.riderId) {
    this.riderId = this.driverId;
  }
});

// Virtuals for backward compatibility
VehicleSchema.virtual('registrationNumber').get(function() { return this.vehicleNumber; });
VehicleSchema.virtual('plateNumber').get(function() { return this.vehicleNumber; });
VehicleSchema.virtual('number').get(function() { return this.vehicleNumber; });
VehicleSchema.virtual('type').get(function() { return this.vehicleType; });
VehicleSchema.virtual('modelName').get(function() { return this.vehicleModel; });

// Indexes
VehicleSchema.index({ rcStatus: 1 });

export default mongoose.model<IVehicle>('Vehicle', VehicleSchema);
