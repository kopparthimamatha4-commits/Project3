import mongoose, { Document, Schema } from 'mongoose';

export interface IWallet extends Document {
  userId: mongoose.Types.ObjectId;
  balance: number;
  currency: string;
  isLocked: boolean;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const WalletSchema = new Schema<IWallet>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  balance: { type: Number, required: true, default: 0, min: [0, 'Balance cannot be negative'] },
  currency: { type: String, default: 'INR' },
  isLocked: { type: Boolean, default: false },
  isDeleted: { type: Boolean, default: false, index: true }
}, {
  timestamps: true
});

// Indexes
WalletSchema.index({ userId: 1 });

export default mongoose.model<IWallet>('Wallet', WalletSchema);
