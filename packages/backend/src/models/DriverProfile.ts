
import mongoose, { Schema, Document } from 'mongoose';

export interface IDriverProfile extends Document {
    userId: mongoose.Types.ObjectId;
    name: string;
    profileImage?: string;
    experienceYears: number;
    transmissionExpertise: 'manual' | 'automatic' | 'both';
    rating: number;
    totalRatings: number; // To calculate average
    totalTrips?: number;
    isOnline: boolean;
    documents: mongoose.Types.ObjectId[]; // Ref to Document collection
    bankDetails?: {
        bankName: string;
        accountHolderName: string;
        accountNumber: string;
        ifscCode: string;
        branch?: string;
    };
    emergencyContact?: {
        name: string;
        phone: string;
        relationship: string;
    };
    currentLocation?: {
        type: 'Point';
        coordinates: number[]; // [lng, lat]
        heading?: number;
        updatedAt?: Date;
    };
    joinedAt: Date;
    onboardingStatus: 'pending' | 'documents_submitted' | 'under_review' | 'verified' | 'rejected';
    preferences?: {
        language: string;
        notifications: boolean;
        theme: 'light' | 'dark' | 'system';
    };
}

const DriverProfileSchema = new Schema<IDriverProfile>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    profileImage: { type: String },
    experienceYears: {
        type: Number,
        default: 0
    },
    transmissionExpertise: {
        type: String,
        enum: ['manual', 'automatic', 'both'],
        default: 'both'
    },
    rating: {
        type: Number,
        default: 5.0,
        min: 1,
        max: 5
    },
    totalRatings: { type: Number, default: 0 },
    isOnline: {
        type: Boolean,
        default: false,
        index: true
    },
    totalTrips: {
        type: Number,
        default: 0
    },
    documents: [{
        type: Schema.Types.ObjectId,
        ref: 'Document'
    }],
    bankDetails: {
        bankName: { type: String },
        accountHolderName: { type: String },
        accountNumber: { type: String },
        ifscCode: { type: String },
        branch: { type: String }
    },
    emergencyContact: {
        name: { type: String },
        phone: { type: String },
        relationship: { type: String }
    },
    currentLocation: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            default: [0, 0]
        },
        heading: { type: Number, default: 0 },
        updatedAt: { type: Date }
    },
    joinedAt: {
        type: Date,
        default: Date.now
    },
    onboardingStatus: {
        type: String,
        enum: ['pending', 'documents_submitted', 'under_review', 'verified', 'rejected'],
        default: 'pending'
    },
    preferences: {
        language: { type: String, default: 'en' },
        notifications: { type: Boolean, default: true },
        theme: { type: String, enum: ['light', 'dark', 'system'], default: 'system' }
    }
}, {
    timestamps: true,
    collection: 'driverProfiles'
});

// Geo Index for location search
DriverProfileSchema.index({ currentLocation: '2dsphere' });

export default mongoose.model<IDriverProfile>('DriverProfile', DriverProfileSchema);
