import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Star, User, Clock, Shield, Car, AlertCircle, ChevronsRight, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface IncomingRequestPanelProps {
    onAccept: () => void;
    onDecline: () => void;
    ride: {
        passenger: {
            name: string;
            rating: number;
            image?: string;
            isVerified?: boolean;
        };
        pickup: {
            address: string;
            distance: string; // distance from driver
        };
        dropoff: {
            address: string;
        };
        fare: string;
        distance: string; // trip distance
        duration: string; // trip duration
        vehicleType?: string;
        notes?: string;
        type?: string; // Hourly, Outstation, etc.
    };
}

export const IncomingRequestPanel: React.FC<IncomingRequestPanelProps> = ({
    onAccept,
    onDecline,
    ride
}) => {
    const [timeLeft, setTimeLeft] = useState(45); // 45 seconds to accept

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

    const progressPercentage = (timeLeft / 45) * 100;

    return (
        <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-xl z-20">
            {/* Header: Countdown & Type */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900">
                <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded text-[10px] font-bold tracking-wider uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                        {ride.type || 'Ride Request'}
                    </span>
                    {ride.vehicleType && (
                        <span className="px-2.5 py-1 rounded text-[10px] font-medium tracking-wider uppercase bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                            {ride.vehicleType}
                        </span>
                    )}
                    {(ride as any).transmission && (
                        <span className="px-2.5 py-1 rounded text-[10px] font-bold tracking-wider uppercase bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                            {(ride as any).transmission}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <Clock size={16} className={timeLeft < 10 ? 'text-red-500' : 'text-emerald-600'} />
                    <span className={`text-sm font-bold tabular-nums ${timeLeft < 10 ? 'text-red-500' : 'text-emerald-600'}`}>
                        {timeLeft}s
                    </span>
                </div>
            </div>

            {/* Expiring Progress */}
            <div className="h-1 w-full bg-slate-100 dark:bg-slate-800">
                <div
                    className={`h-full transition-all duration-1000 ease-linear ${timeLeft < 10 ? 'bg-red-500' : 'bg-emerald-600'}`}
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">

                {/* Driver Distance Alert */}
                <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                    <Navigation size={18} className="text-blue-600 dark:text-blue-400 shrink-0" />
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{ride.pickup.distance} away</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Pickup is near your current location</p>
                    </div>
                </div>

                {/* Main Stats */}
                <div className="text-center py-6 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Estimated Fare</p>
                    <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">₹{ride.fare}</h1>

                    <div className="flex items-center justify-center gap-6">
                        <div className="text-center">
                            <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{ride.distance}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Distance</p>
                        </div>
                        <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                        <div className="text-center">
                            <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{ride.duration}</p>
                            <p className="text-[10px] text-slate-400 uppercase tracking-wide">Duration</p>
                        </div>
                    </div>
                </div>

                {/* Locations Timeline */}
                <div className="relative pl-4 space-y-8">
                    {/* Line */}
                    <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-slate-200 dark:bg-slate-700"></div>

                    {/* Pickup */}
                    <div className="relative flex items-start gap-4">
                        <div className="relative z-10 w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 border-4 border-white dark:border-slate-900 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shadow-sm shrink-0">
                            <div className="w-3 h-3 bg-emerald-600 rounded-full"></div>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Pickup</p>
                            <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">{ride.pickup.address}</h3>
                            {ride.notes && (
                                <div className="mt-2 flex items-start gap-2 text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/10 p-2 rounded">
                                    <AlertCircle size={12} className="mt-0.5" />
                                    <span>Note: {ride.notes}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Dropoff */}
                    <div className="relative flex items-start gap-4">
                        <div className="relative z-10 w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border-4 border-white dark:border-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 shadow-sm shrink-0">
                            <MapPin size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Drop-off</p>
                            <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-tight">{ride.dropoff.address}</h3>
                        </div>
                    </div>
                </div>

                {/* Passenger */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0">
                        {ride.passenger.image ? (
                            <img src={ride.passenger.image} alt={ride.passenger.name} className="w-full h-full object-cover" />
                        ) : (
                            <User className="w-full h-full p-2.5 text-slate-400" />
                        )}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                            <h3 className="font-bold text-slate-900 dark:text-white">{ride.passenger.name}</h3>
                            {ride.passenger.isVerified && <Shield size={14} className="text-emerald-500 fill-emerald-500" />}
                        </div>
                        <div className="flex items-center gap-1">
                            <Star size={12} className="text-yellow-500 fill-yellow-500" />
                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{ride.passenger.rating}</span>
                        </div>
                    </div>
                </div>

            </div>

            {/* Footer Actions - Swipe or Click */}
            <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <Button
                    onClick={onAccept}
                    className="w-full h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-3 text-lg font-bold uppercase tracking-wide transition-all active:scale-[0.98]"
                >
                    Slide to Accept <ChevronsRight className="animate-pulse" />
                </Button>

                <button
                    onClick={onDecline}
                    className="w-full h-12 flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-bold text-sm tracking-wide uppercase transition-colors"
                >
                    <X size={16} /> Decline Request
                </button>
            </div>
        </div>
    );
};
