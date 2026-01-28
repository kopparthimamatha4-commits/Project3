import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, Wallet, Star } from 'lucide-react';

interface RideCompletionProps {
    ride: any;
    onClose: () => void;
}

export const RideCompletionSummary: React.FC<RideCompletionProps> = ({ ride, onClose }) => {
    // const [showConfetti, setShowConfetti] = useState(true);

    // useEffect(() => {
    //     const timer = setTimeout(() => setShowConfetti(false), 5000);
    //     return () => clearTimeout(timer);
    // }, []);

    // Calculate earnings (dummy logic: 85% of fare)
    const fare = parseFloat(ride.fare);
    const earnings = Math.round(fare * 0.85);

    return (
        <div className="h-full w-full flex flex-col bg-slate-50 dark:bg-slate-950 overflow-y-auto">
            {/* Celebration Header */}
            <div className="bg-emerald-600 p-8 pt-12 text-center relative overflow-hidden shrink-0">
                <div className="relative z-10">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-in zoom-in duration-500">
                        <CheckCircle2 size={40} className="text-emerald-600" />
                    </div>
                    <h1 className="text-3xl font-black text-white px-4">Trip Completed!</h1>
                    <p className="text-emerald-100 font-medium mt-1">You made a great drive.</p>
                </div>

                {/* Decorative Circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
            </div>

            <div className="flex-1 p-6 -mt-6">
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-6 border border-slate-100 dark:border-slate-800 space-y-6">

                    {/* Earnings Card */}
                    <div className="text-center border-b border-slate-100 dark:border-slate-800 pb-6">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Earnings</p>
                        <h2 className="text-5xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-1">
                            <span className="text-2xl text-slate-400 mt-2">₹</span>
                            {earnings}
                        </h2>
                        <div className="inline-flex items-center gap-2 mt-3 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">
                            <Wallet size={14} className="text-emerald-600" />
                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Cash Payment Collected: ₹{ride.fare}</span>
                        </div>
                    </div>

                    {/* Trip Details */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm font-medium">
                            <span className="text-slate-500">Distance</span>
                            <span className="text-slate-900 dark:text-white font-bold">{ride.distance}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-medium">
                            <span className="text-slate-500">Duration</span>
                            <span className="text-slate-900 dark:text-white font-bold">{ride.duration}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm font-medium">
                            <span className="text-slate-500">Platform Fee</span>
                            <span className="text-red-500 font-bold">- ₹{fare - earnings}</span>
                        </div>
                    </div>

                    {/* Rider Rating (Placeholder) */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 text-center">
                        <p className="text-xs text-slate-400 font-bold mb-2">HOW WAS THE RIDER?</p>
                        <div className="flex justify-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={28} className="text-slate-200 dark:text-slate-700 fill-current hover:text-yellow-400 transition-colors cursor-pointer" />
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <div className="p-6 pt-0 shrink-0">
                <Button
                    className="w-full h-14 text-lg font-bold rounded-xl shadow-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
                    onClick={onClose}
                >
                    GO ONLINE
                </Button>
            </div>

        </div>
    );
};
