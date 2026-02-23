
import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
    userId: mongoose.Types.ObjectId;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'success' | 'error' | 'promotion';
    isRead: boolean;
    metadata?: any;
    createdAt?: Date;
    updatedAt?: Date;
}


const NotificationSchema = new Schema<INotification>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
        type: String,
        enum: ['info', 'warning', 'success', 'error', 'promotion'],
        default: 'info'
    },
    isRead: { type: Boolean, default: false },
    metadata: Schema.Types.Mixed
}, {
    timestamps: true,
    collection: 'notifications'
});

export default mongoose.model<INotification>('Notification', NotificationSchema);
