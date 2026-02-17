import mongoose, { Schema, Document } from 'mongoose';

export interface IPromo extends Document {
    code: string;
    description: string;
    discountType: 'percentage' | 'fixed';
    discountValue: number;
    minAmount: number;
    maxDiscount?: number;
    validFrom: Date;
    validTo: Date;
    usageLimit: number;
    usedCount: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const PromoSchema = new Schema<IPromo>({
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    description: { type: String, required: true },
    discountType: {
        type: String,
        enum: ['percentage', 'fixed'],
        required: true,
        default: 'percentage'
    },
    discountValue: { type: Number, required: true },
    minAmount: { type: Number, default: 0 },
    maxDiscount: { type: Number },
    validFrom: { type: Date, required: true },
    validTo: { type: Date, required: true },
    usageLimit: { type: Number, default: 100 },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
}, {
    timestamps: true,
    collection: 'promos'
});

// Add index for code and validity
PromoSchema.index({ code: 1, isActive: 1, validTo: 1 });

export default mongoose.model<IPromo>('Promo', PromoSchema);
