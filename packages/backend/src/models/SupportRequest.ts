import mongoose, { Schema, Document } from 'mongoose';

export interface ISupportRequest extends Document {
    userId: mongoose.Types.ObjectId;
    type: 'chat' | 'email' | 'safety';
    subject?: string;
    message?: string;
    body?: string; // for email
    issueType?: string; // for safety
    description?: string; // for safety
    timestamp: Date;
    status: 'pending' | 'resolved' | 'urgent';
    priority?: 'low' | 'medium' | 'high';
}

const SupportRequestSchema = new Schema<ISupportRequest>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['chat', 'email', 'safety'], required: true },
    subject: String,
    message: String,
    body: String,
    issueType: String,
    description: String,
    timestamp: { type: Date, default: Date.now },
    status: { type: String, enum: ['pending', 'resolved', 'urgent'], default: 'pending' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'low' }
}, {
    timestamps: true
});

export default mongoose.model<ISupportRequest>('SupportRequest', SupportRequestSchema);
