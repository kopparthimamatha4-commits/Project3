
import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
    riderId: mongoose.Types.ObjectId;
    make: string;
    vehicleModel: string;
    plateNumber: string;
    transmission: 'manual' | 'automatic';
    fuelType: 'petrol' | 'diesel' | 'cng' | 'electric';
    category: 'hatchback' | 'sedan' | 'suv' | 'luxury';
    color?: string;
    type?: '2w' | '4w';
    documents: mongoose.Types.ObjectId[]; // RC Docs
    insuranceExpiry?: Date;
    isVerified: boolean;
    isDefault: boolean;
}

const VehicleSchema = new Schema<IVehicle>({
    riderId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    make: { type: String, required: true },
    vehicleModel: { type: String, required: true },
    plateNumber: {
        type: String,
        required: true,
        uppercase: true,
        trim: true,
        unique: true
    },
    color: { type: String },
    type: { type: String, enum: ['2w', '4w'], default: '4w' },
    transmission: {
        type: String,
        enum: ['manual', 'automatic'],
        required: true
    },
    fuelType: {
        type: String,
        enum: ['petrol', 'diesel', 'cng', 'electric'],
        required: true
    },
    category: {
        type: String,
        enum: ['hatchback', 'sedan', 'suv', 'luxury'],
        default: 'sedan'
    },
    documents: [{
        type: Schema.Types.ObjectId,
        ref: 'Document'
    }],
    insuranceExpiry: { type: Date },
    isVerified: { type: Boolean, default: false },
    isDefault: { type: Boolean, default: false }
}, {
    timestamps: true,
    collection: 'vehicles'
});

export default mongoose.model<IVehicle>('Vehicle', VehicleSchema);
