
import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
    riderId: mongoose.Types.ObjectId;
    make: string;
    vehicleModel: string;
    modelName?: string; // Vehicle model name (e.g., "Honda City")
    plateNumber: string;
    registrationNumber?: string; // Alternative field for plate number
    number?: string; // Short vehicle number
    image?: string; // Vehicle image URL/path
    transmission: 'manual' | 'automatic';
    fuelType: 'petrol' | 'diesel' | 'cng' | 'electric';
    category: 'hatchback' | 'sedan' | 'suv' | 'luxury';
    color?: string;
    type?: '2w' | '4w' | 'mini' | 'sedan' | 'bike' | 'auto' | 'standard' | 'premium';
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
    modelName: { type: String }, // Vehicle model name
    plateNumber: {
        type: String,
        required: true,
        uppercase: true,
        trim: true,
        unique: true
    },
    registrationNumber: { type: String }, // Alternative field
    number: { type: String }, // Short number
    image: { type: String }, // Vehicle image path
    color: { type: String },
    type: {
        type: String,
        enum: ['2w', '4w', 'mini', 'sedan', 'bike', 'auto', 'standard', 'premium'],
        default: '4w'
    },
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
