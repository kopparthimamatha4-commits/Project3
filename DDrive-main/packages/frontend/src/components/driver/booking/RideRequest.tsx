import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Star, User, Clock, X } from 'lucide-react';

interface RideRequestProps {
    onAccept: () => void;
    onDecline: () => void;
    pickupLocation: string;
    dropoffLocation: string;
    fare: string;
    distance: string;
    duration: string;
    passengerName: string;
    passengerRating: number;
}

export const RideRequest: React.FC<RideRequestProps> = ({
    onAccept,
    onDecline,
    pickupLocation,
    dropoffLocation,
    fare,
    distance,
    duration,
    passengerName,
    passengerRating
}) => {
    const [timeLeft, setTimeLeft] = useState(30); // 30 seconds to accept

    useEffect(() => {
        if (timeLeft <= 0) {
            onDecline();
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, onDecline]);

    const progressPercentage = (timeLeft / 30) * 100;

    return (
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden w-full max-w-lg mx-auto animate-in slide-in-from-bottom duration-300">
            {/* Header with Countdown */}
            <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">New Ride Request</h3>
                <div className="flex items-center gap-2">
                    <Clock size={14} className={timeLeft < 10 ? 'text-red-500' : 'text-emerald-700'} />
                    <span className={`text-sm font-bold ${timeLeft < 10 ? 'text-red-500' : 'text-emerald-700'}`}>
                        {timeLeft}s
                    </span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
                <div
                    className={`h-full transition-all duration-1000 ${timeLeft < 10 ? 'bg-red-500' : 'bg-emerald-700'}`}
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            <div className="p-5 space-y-5">
                {/* Fare & Distance */}
                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Estimated Fare</p>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">₹{fare}</h2>
                    <div className="flex items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <span>{distance}</span>
                        <span>•</span>
                        <span>{duration}</span>
                    </div>
                </div>

                {/* Passenger Info */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
                        <User size={18} />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <p className="font-semibold text-sm text-slate-900 dark:text-white">{passengerName}</p>
                            <div className="flex items-center gap-0.5 px-1.5 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 rounded">
                                <Star size={10} className="fill-yellow-500 text-yellow-500" />
                                <span className="text-xs font-semibold text-yellow-700 dark:text-yellow-400">{passengerRating}</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Verified Rider</p>
                    </div>
                </div>

                {/* Locations */}
                <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="w-8 h-8 rounded bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 flex-shrink-0">
                            <Navigation size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Pickup Location</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{pickupLocation}</p>
                            <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">3 mins away</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 flex-shrink-0">
                            <MapPin size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Drop-off Location</p>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{dropoffLocation}</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                        onClick={onDecline}
                        className="py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                    >
                        Decline
                    </button>
                    <button
                        onClick={onAccept}
                        className="py-3 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold transition-colors text-sm"
                    >
                        Accept Ride
                    </button>
                </div>
            </div>
        </div>
    );
};
