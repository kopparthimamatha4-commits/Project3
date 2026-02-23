import mongoose, { Schema, Document } from 'mongoose';

export interface IDocumentEntity extends Document {
  driverId: mongoose.Types.ObjectId;
  ownerId?: mongoose.Types.ObjectId; // Alias
  ownerType?: 'DRIVER' | 'VEHICLE' | 'USER'; // Alias
  type: 'DRIVING_LICENSE' | 'AADHAR' | 'PAN' | 'VEHICLE_RC' | 'INSURANCE' | 'PERMIT' | string;
  fileUrl: string;
  url?: string; // Alias
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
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
  ownerId: { type: Schema.Types.ObjectId, ref: 'User' }, // Alias for compatibility
  ownerType: { type: String, enum: ['DRIVER', 'VEHICLE', 'USER'] }, // Alias for compatibility
  type: {
    type: String,
    enum: ['DRIVING_LICENSE', 'AADHAR', 'PAN', 'VEHICLE_RC', 'INSURANCE', 'PERMIT'],
    required: true,
    index: true
  },
  fileUrl: { type: String, required: true },
  url: { type: String }, // Alias for compatibility
  status: {
    type: String,
    enum: ['PENDING', 'VERIFIED', 'REJECTED'],
    default: 'PENDING',
    index: true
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

// No explicit indexes needed here as they are defined on the fields

export default mongoose.model<IDocumentEntity>('Document', DocumentSchema);
