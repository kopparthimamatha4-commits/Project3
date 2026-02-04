import mongoose, { Schema, Document } from 'mongoose';

export interface IOTP extends Document {
    phoneNumber: string;
    otp: string;
    expiresAt: Date;
    createdAt: Date;
}

const OTPSchema = new Schema<IOTP>({
    phoneNumber: { type: String, required: true },
    otp: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    createdAt: { type: Date, default: Date.now, expires: 300 } // Auto-delete after 5 mins (300s)
});

// Index for fast lookups
OTPSchema.index({ phoneNumber: 1 });

export default mongoose.model<IOTP>('OTP', OTPSchema);
