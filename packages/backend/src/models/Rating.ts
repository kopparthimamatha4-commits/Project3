import mongoose, { Document, Schema } from 'mongoose';

export interface IRating extends Document {
  tripId: mongoose.Types.ObjectId;
  driverId: mongoose.Types.ObjectId;
  riderId: mongoose.Types.ObjectId;
  driverRating: number;
  riderRating?: number;
  driverComment?: string;
  riderComment?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RatingSchema = new Schema<IRating>({
  tripId: { type: Schema.Types.ObjectId, ref: 'Trip', required: true, unique: true },
  driverId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  riderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  driverRating: { type: Number, required: true, min: 1, max: 5 },
  riderRating: { type: Number, min: 1, max: 5 },
  driverComment: { type: String },
  riderComment: { type: String }
}, {
  timestamps: true
});

// Indexes
RatingSchema.index({ tripId: 1 });
RatingSchema.index({ driverId: 1 });
RatingSchema.index({ riderId: 1 });

export default mongoose.model<IRating>('Rating', RatingSchema);
