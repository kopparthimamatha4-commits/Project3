import React, { useState } from 'react';
import { Star, ThumbsUp, CheckCircle, Send } from 'lucide-react';

interface RatingModalProps {
    isOpen: boolean;
    setRating: (r: number) => void;
    rating: number;
    setSelectedTip: (t: number) => void;
    selectedTip: number;
    driverName?: string;
    onClose?: () => void;
}

export const RatingModal = ({ isOpen, setRating, rating, setSelectedTip, selectedTip, driverName = "Driver", onClose }: RatingModalProps) => {
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-500"></div>
            <div className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden animate-spring-up ring-1 ring-white/20">

                {!submitted ? (
                    <>
                        <div className="h-32 bg-blue-600 relative overflow-hidden flex items-center justify-center">
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #fff 2px, transparent 2.5px)', backgroundSize: '16px 16px' }}></div>
                            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                            <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>

                            <div className="text-center z-10 transform translate-y-2">
                                <div className="w-14 h-14 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg animate-bounce-custom rotate-3">
                                    <ThumbsUp className="text-blue-600 w-7 h-7" fill="currentColor" />
                                </div>
                                <h2 className="text-white text-xl font-bold tracking-tight">You've Arrived!</h2>
                            </div>
                        </div>
                        <div className="px-6 py-8 text-center bg-white">
                            <div className="mb-8">
                                <p className="text-slate-500 text-sm font-medium mb-1">How was your ride with</p>
                                <h3 className="text-2xl font-bold text-slate-900">{driverName}?</h3>
                            </div>
                            <div className="flex justify-center gap-2 mb-10">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button key={star} onClick={() => setRating(star)} className="group relative transition-transform hover:scale-110 focus:outline-none p-1">
                                        <Star size={40} className={`transition-colors duration-200 ${rating >= star ? 'text-yellow-400 fill-yellow-400 drop-shadow-md' : 'text-slate-100 fill-slate-50 group-hover:text-yellow-200'}`} strokeWidth={rating >= star ? 0 : 2} />
                                    </button>
                                ))}
                            </div>
                            {rating > 0 && (
                                <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in-up">
                                    {['Clean Car', 'Good Driving', 'Polite', 'Safe'].map((tag) => (
                                        <button key={tag} className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors">{tag}</button>
                                    ))}
                                </div>
                            )}
                            <div className="mb-8 bg-slate-50 p-4 rounded-2xl">
                                <p className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-3">Add a Tip for {driverName}</p>
                                <div className="flex justify-center gap-3">
                                    {[10, 20, 50].map((amt) => (
                                        <button key={amt} onClick={() => setSelectedTip(amt === selectedTip ? 0 : amt)} className={`w-16 h-12 rounded-xl font-bold text-sm transition-all border-2 ${selectedTip === amt ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' : 'bg-white text-slate-600 border-transparent shadow-sm hover:border-slate-200'}`}>₹{amt}</button>
                                    ))}
                                </div>
                            </div>
                            <button
                                onClick={() => { setSubmitted(true); if (onClose) setTimeout(onClose, 2000); }}
                                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-200 hover:bg-black hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 active:scale-95"
                            >
                                <span>Submit Feedback</span>
                                <Send size={18} />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="p-12 flex flex-col items-center justify-center text-center animate-fade-in">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-spring-up">
                            <CheckCircle size={40} className="text-green-600" strokeWidth={3} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Thank you!</h2>
                        <p className="text-slate-500 font-medium">Your feedback helps us improve.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
