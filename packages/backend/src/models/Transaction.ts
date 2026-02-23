import mongoose, { Document, Schema } from 'mongoose';

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId;
  tripId?: mongoose.Types.ObjectId;
  amount: number;
  type: 'DEBIT' | 'CREDIT' | 'REFUND' | 'COMMISSION' | 'TOPUP' | 'debit' | 'credit';
  description?: string;
  title?: string;
  method?: string;
  balanceBefore?: number;
  balanceAfter?: number;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'completed' | 'pending' | 'failed';
  referenceId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  tripId: { type: Schema.Types.ObjectId, ref: 'Trip' },
  amount: { type: Number, required: true },
  type: {
    type: String,
    enum: ['DEBIT', 'CREDIT', 'REFUND', 'COMMISSION', 'TOPUP', 'debit', 'credit'],
    required: true
  },
  description: { type: String },
  title: { type: String },
  method: { type: String },
  balanceBefore: { type: Number },
  balanceAfter: { type: Number },
  status: {
    type: String,
    enum: ['PENDING', 'SUCCESS', 'FAILED', 'completed', 'pending', 'failed'],
    default: 'PENDING'
  },
  referenceId: { type: String, unique: true, sparse: true }
}, {
  timestamps: true
});

// Pre-save to ensure referenceId exists
TransactionSchema.pre('save', function() {
  if (!this.referenceId) {
    this.referenceId = `TX-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
  }
  if (!this.description && this.title) {
    this.description = this.title;
  }
});

// Indexes
TransactionSchema.index({ userId: 1 });
TransactionSchema.index({ tripId: 1 });
TransactionSchema.index({ type: 1 });
TransactionSchema.index({ status: 1 });
TransactionSchema.index({ referenceId: 1 }, { unique: true });
TransactionSchema.index({ createdAt: 1 });

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
