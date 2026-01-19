import React, { useState } from 'react';
import { ShineButton } from '@/components/ui/ShineButton';
import { Check, MapPin, Clock, Download, Star, CreditCard, Receipt, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { UserInfoCard } from '@/components/shared/UserInfoCard';
import { FareCard } from '@/components/shared/FareCard';

interface Driver {
    id: string;
    name: string;
    rating: number;
    trips: number;
    image?: string;
    vehicle: {
        model: string;
        number: string;
        color: string;
    };
    phone: string;
    vehicleModel?: string; // Add this too as it is used in the component
}

interface TripCompletedScreenProps {
    driver: Driver;
    price: number;
    paymentStatus?: 'pending' | 'paid';
    onProceedToPay: () => void;
    onDownloadReceipt?: () => void;
    onRateDriver?: (rating: number, feedback: string) => void;
}

export const TripCompletedScreen: React.FC<TripCompletedScreenProps> = ({
    driver,
    price,
    paymentStatus = 'pending',
    onProceedToPay,
    onDownloadReceipt,
    onRateDriver
}) => {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [ratingSubmitted, setRatingSubmitted] = useState(false);

    const handleRatingSubmit = () => {
        if (onRateDriver) {
            onRateDriver(rating, feedback);
            setRatingSubmitted(true);
        }
    };

    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in slide-in-from-bottom duration-500 font-sans transition-colors duration-300 overflow-y-auto">
            <div className="flex-1 flex flex-col items-center p-6 text-center">

                {/* 1. Completion Animation */}
                <div className="w-20 h-20 bg-emerald-100 dark:bg-teal-500/10 rounded-full flex items-center justify-center mb-4 animate-in zoom-in-50 duration-700 ease-spring mt-4">
                    <div className="w-12 h-12 bg-emerald-500 dark:bg-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-emerald-900/50 animate-in zoom-in duration-500 delay-150">
                        <Check size={24} className="text-white stroke-[3] animate-in fade-in duration-700 delay-300" />
                    </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Trip Completed</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Thank you for riding with D-Drive</p>

                <div className="w-full max-w-sm space-y-4 mb-6">
                    {/* 2. Driver Info (Refactored) */}
                    <div className="relative">
                        <UserInfoCard
                            image={driver.image}
                            name={driver.name}
                            subtitle={driver.vehicleModel}
                            rating={driver.rating || 4.9}
                            className="text-left w-full relative z-10"
                        />
                        {/* Payment Status Badge overlay */}
                        <div className={`absolute top-4 right-4 z-20 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1
                            ${paymentStatus === 'paid'
                                ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100'
                                : 'bg-amber-50 text-amber-600 ring-1 ring-amber-100'}
                        `}>
                            {paymentStatus === 'paid' ? <Check size={10} /> : <Clock size={10} />}
                            {paymentStatus === 'paid' ? 'PAID' : 'PENDING'}
                        </div>
                    </div>

                    {/* 3. Fare Breakdown (Refactored) */}
                    <FareCard
                        items={[
                            { label: 'Base Fare', value: `₹${(price * 0.8).toFixed(0)}` },
                            { label: 'Taxes & Fees', value: `₹${(price * 0.2).toFixed(0)}` }
                        ]}
                        total={price}
                    />

                    {/* 4. Download Receipt */}
                    {paymentStatus === 'paid' && (
                        <button
                            onClick={onDownloadReceipt}
                            className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
                        >
                            <Download size={16} />
                            Download Receipt
                        </button>
                    )}
                </div>

                {/* 5. Rate Driver UI */}
                {paymentStatus === 'paid' && !ratingSubmitted && (
                    <div className="w-full max-w-sm animate-in slide-in-from-bottom-4 duration-500 delay-200">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Rate your Driver</h3>
                        <div className="flex justify-center gap-3 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className="focus:outline-none hover:scale-110 transition-transform"
                                >
                                    <Star
                                        size={32}
                                        className={`transition-colors ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 dark:text-slate-700'}`}
                                        strokeWidth={rating >= star ? 0 : 2}
                                    />
                                </button>
                            ))}
                        </div>
                        {rating > 0 && (
                            <div className="animate-in fade-in duration-300">
                                <textarea
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    placeholder="Write a review (optional)..."
                                    className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 mb-3 resize-none h-20"
                                />
                                <Button onClick={handleRatingSubmit} className="w-full bg-slate-900 text-white rounded-xl py-3 text-sm font-bold">
                                    Submit Rating
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Bottom Actions */}
            <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)]">
                {paymentStatus === 'pending' ? (
                    <ShineButton
                        text={`Pay ₹${price}`}
                        onClick={onProceedToPay}
                        className="w-full rounded-xl py-4 shadow-lg shadow-emerald-900/10"
                    />
                ) : (
                    <Button
                        onClick={() => window.location.reload()} // Placeholder for "Back to Home"
                        className="w-full bg-[#2D4A53] hover:bg-[#233b41] text-white rounded-xl py-4 font-bold shadow-lg shadow-[#2D4A53]/20"
                    >
                        Book Another Ride
                    </Button>
                )}
            </div>
        </div>
    );
};
