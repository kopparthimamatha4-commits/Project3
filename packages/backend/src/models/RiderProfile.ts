
import mongoose, { Schema, Document } from 'mongoose';

export interface IRiderProfile extends Document {
    userId: mongoose.Types.ObjectId;
    name: string;
    profileImage?: string;
    emergencyContact?: {
        name: string;
        phone: string;
        relationship: string;
    };
    // References to external collections or embedded array of IDs? 
    // User requested "vehicles[]" in profile. Could be IDs or objects. 
    // Given separate collection request for 'vehicles', these should be IDs.
    vehicles: mongoose.Types.ObjectId[];
    savedLocations: mongoose.Types.ObjectId[];
    preferences?: {
        language?: string;
        notificationEnabled?: boolean;
    };
    joinedAt: Date;
}

const RiderProfileSchema = new Schema<IRiderProfile>({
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
    emergencyContact: {
        name: String,
        phone: String,
        relationship: String
    },
    vehicles: [{
        type: Schema.Types.ObjectId,
        ref: 'Vehicle'
    }],
    savedLocations: [{
        type: Schema.Types.ObjectId,
        ref: 'Location'
    }],
    preferences: {
        language: { type: String, default: 'en' },
        notificationEnabled: { type: Boolean, default: true }
    },
    joinedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true,
    collection: 'riderProfiles'
});

export default mongoose.model<IRiderProfile>('RiderProfile', RiderProfileSchema);
