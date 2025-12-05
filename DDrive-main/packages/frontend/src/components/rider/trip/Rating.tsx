import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
    onSubmit: (rating: number, tip: number) => void;
}

export const Rating: React.FC<RatingProps> = ({ onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [tip, setTip] = useState(0);

    const tips = [10, 20, 50];

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-auto text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl overflow-hidden">
                <img src="/Driver-illustration-removebg-preview.png" alt="Driver" className="w-full h-full object-cover" />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-1">Rate Michael</h2>
            <p className="text-slate-500 mb-6">How was your trip?</p>

            {/* Stars */}
            <div className="flex justify-center gap-2 mb-8">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110 focus:outline-none"
                    >
                        <Star
                            size={32}
                            className={`${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`}
                        />
                    </button>
                ))}
            </div>

            {/* Tips */}
            {rating > 0 && (
                <div className="mb-8 animate-fade-in">
                    <p className="text-sm font-medium text-slate-700 mb-3">Add a tip for Michael?</p>
                    <div className="flex justify-center gap-3">
                        {tips.map((amount) => (
                            <button
                                key={amount}
                                onClick={() => setTip(amount === tip ? 0 : amount)}
                                className={`
                                    w-16 py-2 rounded-full font-medium border transition-all
                                    ${tip === amount
                                        ? 'bg-slate-900 text-white border-slate-900'
                                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-900'}
                                `}
                            >
                                ₹{amount}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={() => onSubmit(rating, tip)}
                disabled={rating === 0}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Submit Review
            </button>
        </div>
    );
};
