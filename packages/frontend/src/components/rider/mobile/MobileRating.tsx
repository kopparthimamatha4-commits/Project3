import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

interface MobileRatingProps {
    onSubmit: () => void;
}

export const MobileRating: React.FC<MobileRatingProps> = ({ onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-slate-50 p-6">
            <div className="bg-white w-full max-w-sm rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 text-center animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 rounded-full bg-slate-100 mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg">
                    <img src="https://randomuser.me/api/portraits/men/44.jpg" alt="Driver" className="w-full h-full object-cover" />
                </div>

                <h2 className="text-xl font-bold text-slate-900 mb-1">Rate Rajesh</h2>
                <p className="text-xs text-slate-400 mb-8">How was your ride?</p>

                <div className="flex justify-center gap-3 mb-8">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            onClick={() => setRating(star)}
                            className={`text-3xl transition-transform hover:scale-110 active:scale-95 ${star <= rating ? 'text-yellow-400' : 'text-slate-200'}`}
                        >
                            <FaStar />
                        </button>
                    ))}
                </div>

                {rating > 0 && (
                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Say something nice... (optional)"
                        className="w-full bg-slate-50 rounded-xl p-4 text-xs font-medium text-slate-900 placeholder:text-slate-400 outline-none mb-6 min-h-[80px]"
                    />
                )}

                <button
                    onClick={onSubmit}
                    disabled={rating === 0}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-sm shadow-lg disabled:opacity-50 disabled:shadow-none transition-all active:scale-[0.98]"
                >
                    Submit Review
                </button>
            </div>
        </div>
    );
};
