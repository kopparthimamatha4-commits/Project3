
import mongoose, { Schema, Document } from 'mongoose';

export interface IEarning extends Document {
    driverId: mongoose.Types.ObjectId;
    bookingId: mongoose.Types.ObjectId;
    amount: number;
    currency: string;
    type: 'TRIP' | 'INCENTIVE' | 'BONUS' | 'ADJUSTMENT';
    status: 'PENDING' | 'PROCESSED';
    date: Date;
}

const EarningSchema = new Schema<IEarning>({
    driverId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking' }, // Optional for non-trip earnings
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    type: {
        type: String,
        enum: ['TRIP', 'INCENTIVE', 'BONUS', 'ADJUSTMENT'],
        default: 'TRIP'
    },
    status: {
        type: String,
        enum: ['PENDING', 'PROCESSED'],
        default: 'PROCESSED'
    },
    date: { type: Date, default: Date.now, index: true }
}, {
    timestamps: true,
    collection: 'earnings'
});

export default mongoose.model<IEarning>('Earning', EarningSchema);
