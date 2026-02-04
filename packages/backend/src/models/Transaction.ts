import mongoose, { Document, Schema } from 'mongoose';

export interface ITransaction extends Document {
    userId: mongoose.Types.ObjectId;
    tripId?: mongoose.Types.ObjectId;
    amount: number;
    type: 'credit' | 'debit';
    title: string;
    description?: string;
    method?: string;
    status: 'pending' | 'completed' | 'failed';
    createdAt: Date;
}

const TransactionSchema = new Schema<ITransaction>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    tripId: { type: Schema.Types.ObjectId, ref: 'Trip' },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['credit', 'debit'], required: true },
    title: { type: String, required: true },
    description: { type: String },
    method: { type: String },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' }
}, {
    timestamps: true
});

TransactionSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
