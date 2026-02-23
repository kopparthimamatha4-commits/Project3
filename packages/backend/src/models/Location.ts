
import mongoose, { Schema, Document } from 'mongoose';

export interface ILocation extends Document {
    userId: mongoose.Types.ObjectId;
    name: string; // "Home", "Office"
    address: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    type: 'HOME' | 'WORK' | 'OTHER';
}

const LocationSchema = new Schema<ILocation>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    name: { type: String, required: true },
    address: { type: String, required: true },
    coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    type: {
        type: String,
        enum: ['HOME', 'WORK', 'OTHER'],
        default: 'OTHER'
    }
}, {
    timestamps: true,
    collection: 'locations'
});

export default mongoose.model<ILocation>('Location', LocationSchema);
