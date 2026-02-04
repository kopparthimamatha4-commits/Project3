
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    role: 'rider' | 'driver' | 'admin';
    email?: string;
    name: string;
    phone: string;
    password?: string;
    isVerified: boolean;
    status: 'active' | 'inactive' | 'blocked';
    createdAt: Date;
    updatedAt: Date;
    driverProfile?: any; // Populated field
    riderProfile?: any; // Populated field
}

const UserSchema = new Schema<IUser>({
    role: {
        type: String,
        enum: ['rider', 'driver', 'admin'],
        required: true
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        sparse: true, // Allow null/undefined to be unique (if multiple nulls)
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        select: false // Don't return by default
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'blocked'],
        default: 'active'
    },
}, {
    timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
