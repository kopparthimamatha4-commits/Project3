import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';
import { MapPin, Navigation, Star, Clock, User } from 'lucide-react';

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
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden w-full max-w-lg mx-auto animate-in slide-in-from-bottom duration-500">
            {/* Header / Countdown */}
            <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">New Request</span>
                <span className={`text-sm font-black ${timeLeft < 10 ? 'text-red-500' : 'text-emerald-500'}`}>{timeLeft}s</span>
            </div>

            <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
                <div
                    className={`h-full transition-all duration-1000 linear ${timeLeft < 10 ? 'bg-red-500' : 'bg-emerald-500'}`}
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            <div className="p-6 space-y-6">

                {/* Fare & Distance */}
                <div className="text-center">
                    <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-1">₹{fare}</h2>
                    <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500">
                        <span>{distance}</span>
                        <span>•</span>
                        <span>{duration}</span>
                    </div>
                </div>

                {/* Locations */}
                <div className="space-y-4 relative pl-4">
                    {/* Visual Line connecting points */}
                    <div className="absolute left-[23px] top-3 bottom-8 w-0.5 bg-slate-200 dark:bg-slate-700 -z-10"></div>

                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 shrink-0">
                            <Navigation size={16} className="fill-current" />
                        </div>
                        <div className="flex-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pickup</label>
                            <p className="font-bold text-slate-900 dark:text-slate-100 line-clamp-1">{pickupLocation}</p>
                            <p className="text-xs text-slate-500">3 mins away</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 shrink-0">
                            <MapPin size={16} />
                        </div>
                        <div className="flex-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dropoff</label>
                            <p className="font-bold text-slate-900 dark:text-slate-100 line-clamp-1">{dropoffLocation}</p>
                        </div>
                    </div>
                </div>

                {/* Passenger Info */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center text-slate-400 border border-slate-100 dark:border-slate-600">
                        <User size={20} />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <p className="font-bold text-sm text-slate-900 dark:text-white">{passengerName}</p>
                            <div className="flex items-center gap-0.5 bg-white dark:bg-slate-700 px-1.5 py-0.5 rounded shadow-sm">
                                <Star size={10} className="fill-yellow-400 text-yellow-400" />
                                <span className="text-[10px] font-bold">{passengerRating}</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500">Gold Rider</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                    <Button
                        onClick={onDecline}
                        variant="ghost"
                        className="h-14 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold"
                    >
                        Decline
                    </Button>
                    <ShineButton
                        text="ACCEPT RIDE"
                        onClick={onAccept}
                        bgColor="bg-emerald-600"
                        className="h-14 rounded-xl text-lg font-black tracking-wider"
                    />
                </div>
            </div>
        </div>
    );
};
