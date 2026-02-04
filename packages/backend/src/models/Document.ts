
import mongoose, { Schema, Document } from 'mongoose';

export interface IDocumentEntity extends Document {
    ownerType: 'rider' | 'driver' | 'vehicle'; // Extended for clarity
    ownerId: mongoose.Types.ObjectId;
    type: 'DL' | 'PCC' | 'RC' | 'INSURANCE' | 'AADHAR' | 'OTHER';
    url: string; // Cloudinary URL
    status: 'verified' | 'pending' | 'rejected';
    expiryDate?: Date;
    metadata?: any; // Extra info like document number
}

const DocumentSchema = new Schema<IDocumentEntity>({
    ownerType: {
        type: String,
        enum: ['rider', 'driver', 'vehicle'],
        required: true
    },
    ownerId: {
        type: Schema.Types.ObjectId,
        required: true,
        index: true
    },
    type: {
        type: String,
        enum: ['DL', 'PCC', 'RC', 'INSURANCE', 'AADHAR', 'OTHER'],
        required: true
    },
    url: { type: String, required: true },
    status: {
        type: String,
        enum: ['verified', 'pending', 'rejected'],
        default: 'pending'
    },
    expiryDate: { type: Date },
    metadata: { type: Map, of: String }
}, {
    timestamps: true,
    collection: 'documents'
});

export default mongoose.model<IDocumentEntity>('Document', DocumentSchema);
