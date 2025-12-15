import React, { useState } from 'react';
import { Star, Check } from 'lucide-react';

const COLORS = {
    deepBlue: '#1A3A86',
    textDark: '#111827',
};

interface RateDriverProps {
    driverName: string;
    onSubmit?: (rating: number, feedback: string) => void;
}

export const RateDriver = ({ driverName, onSubmit }: RateDriverProps) => {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = () => {
        setIsSubmitted(true);
        if (onSubmit) {
            onSubmit(rating, feedback);
        }
    };

    if (isSubmitted) {
        return (
            <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <Check className="text-green-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Thanks for your feedback!</h3>
            </div>
        );
    }

    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-center text-lg font-bold mb-1" style={{ color: COLORS.textDark }}>
                Rate your driver
            </h3>
            <p className="text-center text-sm text-gray-500 mb-6">
                How was your ride with {driverName}?
            </p>

            <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 transition-transform hover:scale-110 focus:outline-none"
                    >
                        <Star
                            size={32}
                            fill={rating >= star ? "#FBBF24" : "none"}
                            color={rating >= star ? "#FBBF24" : "#D1D5DB"}
                            strokeWidth={rating >= star ? 0 : 2}
                        />
                    </button>
                ))}
            </div>

            <textarea
                placeholder="Write a comment (optional)..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl bg-gray-50 border-none text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-100 mb-4 resize-none transition-all"
            />

            <button
                onClick={handleSubmit}
                disabled={rating === 0}
                className="w-full py-3.5 rounded-xl font-bold text-white shadow-md transition-all hover:shadow-lg disabled:opacity-50 disabled:shadow-none"
                style={{ backgroundColor: rating > 0 ? COLORS.deepBlue : '#9CA3AF' }}
            >
                Submit Rating
            </button>
        </div>
    );
};
