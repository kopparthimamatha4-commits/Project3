import mongoose, { Schema, Document } from 'mongoose';

export interface IAppContent extends Document {
    type: 'article' | 'faq' | 'help_center' | 'legal';
    category?: string;
    title: string;
    content: string;
    metadata?: any;
    isActive: boolean;
}

const AppContentSchema = new Schema<IAppContent>({
    type: { type: String, required: true, index: true },
    category: { type: String },
    title: { type: String, required: true },
    content: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed },
    isActive: { type: Boolean, default: true }
}, {
    timestamps: true
});

export default mongoose.model<IAppContent>('AppContent', AppContentSchema);
