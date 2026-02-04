
import mongoose, { Schema, Document } from 'mongoose';

export interface IActivityLog extends Document {
    userId: mongoose.Types.ObjectId;
    action: string;
    entity: string; // 'booking', 'profile', 'document', etc.
    entityId?: mongoose.Types.ObjectId;
    metadata?: any;
    ipAddress?: string;
    userAgent?: string;
    timestamp: Date;
}

const ActivityLogSchema = new Schema<IActivityLog>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    action: {
        type: String,
        required: true
    }, // 'created', 'updated', 'deleted', 'viewed'
    entity: {
        type: String,
        required: true
    },
    entityId: {
        type: Schema.Types.ObjectId
    },
    metadata: Schema.Types.Mixed,
    ipAddress: String,
    userAgent: String,
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    timestamps: false,
    collection: 'activityLogs'
});

// Index for efficient querying
ActivityLogSchema.index({ userId: 1, timestamp: -1 });

export default mongoose.model<IActivityLog>('ActivityLog', ActivityLogSchema);
