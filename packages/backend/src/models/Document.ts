import mongoose, { Schema, Document } from 'mongoose';

export interface IDocumentEntity extends Document {
  driverId: mongoose.Types.ObjectId;
  ownerId?: mongoose.Types.ObjectId; // Alias
  ownerType?: 'driver' | 'vehicle' | 'user'; // Alias
  type: 'DRIVING_LICENSE' | 'AADHAR' | 'PAN' | 'VEHICLE_RC' | 'INSURANCE' | 'PERMIT' | string;
  fileUrl: string;
  url?: string; // Alias
  status: 'PENDING' | 'VERIFIED' | 'REJECTED' | 'pending' | 'verified' | 'rejected';
  rejectionReason?: string;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  expiryDate?: Date;
  metadata?: any;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentSchema = new Schema<IDocumentEntity>({
  driverId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  ownerId: { type: Schema.Types.ObjectId }, // Alias for compatibility
  ownerType: { type: String, enum: ['driver', 'vehicle', 'user'] }, // Alias for compatibility
  type: {
    type: String,
    required: true
  },
  fileUrl: { type: String, required: true },
  url: { type: String }, // Alias for compatibility
  status: {
    type: String,
    enum: ['PENDING', 'VERIFIED', 'REJECTED', 'pending', 'verified', 'rejected'],
    default: 'PENDING'
  },
  rejectionReason: { type: String },
  reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: { type: Date },
  expiryDate: { type: Date },
  metadata: { type: Schema.Types.Mixed },
  isDeleted: { type: Boolean, default: false }
}, {
  timestamps: true,
  collection: 'documents',
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Sync aliases
DocumentSchema.pre('save', function() {
  if (this.ownerId && !this.driverId) {
    this.driverId = this.ownerId;
  } else if (this.driverId && !this.ownerId) {
    this.ownerId = this.driverId;
  }

  if (this.url && !this.fileUrl) {
    this.fileUrl = this.url;
  } else if (this.fileUrl && !this.url) {
    this.url = this.fileUrl;
  }

  if (this.status && ['pending', 'verified', 'rejected'].includes(this.status)) {
    this.status = this.status.toUpperCase() as any;
  }
});

// Indexes
DocumentSchema.index({ driverId: 1 });
DocumentSchema.index({ status: 1 });
DocumentSchema.index({ type: 1 });

export default mongoose.model<IDocumentEntity>('Document', DocumentSchema);
