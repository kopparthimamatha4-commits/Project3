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
        paymentMethod?: string;
    };
}

export const IncomingRequestPanel: React.FC<IncomingRequestPanelProps> = ({
    onAccept,
    onDecline,
    ride
}) => {
    const [timeLeft, setTimeLeft] = useState(45);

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
        <div className="flex flex-col h-full w-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
            {/* Minimal Progress Line */}
            <div className="h-0.5 w-full bg-slate-100 dark:bg-slate-800">
                <div
                    className={`h-full transition-all duration-1000 ease-linear ${timeLeft < 10 ? 'bg-red-500' : 'bg-emerald-500'}`}
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            <div className="flex-1 flex flex-col p-5 bg-slate-50/30 dark:bg-slate-900/50 overflow-y-auto">

                {/* 1. Rider Information */}
                <div className="flex items-start gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0 border border-slate-100 dark:border-slate-700">
                        {ride.passenger.image ? (
                            <img src={ride.passenger.image} alt={ride.passenger.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <User size={18} className="text-slate-400" />
                            </div>
                        )}
                    </div>

                    <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-medium text-slate-900 dark:text-slate-100 text-sm leading-tight truncate">
                                    {ride.passenger.name}
                                </h3>
                                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                                    <span className="flex items-center gap-0.5 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-100 dark:border-slate-700 shadow-sm text-slate-600 dark:text-slate-400 font-medium">
                                        <Star size={8} className="fill-slate-400 text-slate-400" /> {ride.passenger.rating}
                                    </span>
                                    <span className="text-slate-300 dark:text-slate-600">|</span>
                                    <span className="capitalize">{ride.paymentMethod || 'Cash'}</span>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                                <div className="flex items-center gap-1">
                                    {(ride as any).transmission && (
                                        <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded capitalize border border-slate-100 dark:border-slate-700">
                                            {(ride as any).transmission}
                                        </span>
                                    )}
                                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-700 capitalize">
                                        {ride.vehicleType || 'Standard'}
                                    </span>
                                </div>
                                <span className="text-[10px] text-slate-400 font-medium">
                                    {ride.distance} • {ride.duration}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Route Timeline */}
                <div className="relative pl-3 space-y-4 mb-6">
                    {/* Dotted Line */}
                    <div className="absolute left-[5px] top-2 bottom-3 w-px border-l border-dashed border-slate-300 dark:border-slate-600"></div>

                    {/* Pickup */}
                    <div className="flex items-start gap-3 relative group">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-slate-900 shrink-0 mt-1 relative z-10" />
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 font-medium mb-0.5">Pickup</p>
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-snug truncate font-normal">
                                {ride.pickup.address}
                            </p>
                            <p className="text-[10px] text-emerald-600 font-medium mt-0.5">
                                {ride.pickup.distance} from you
                            </p>
                        </div>
                    </div>

                    {/* Dropoff */}
                    <div className="flex items-start gap-3 relative">
                        <div className="w-2.5 h-2.5 rounded-sm bg-red-500 ring-4 ring-white dark:ring-slate-900 shrink-0 mt-1 relative z-10" />
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 font-medium mb-0.5">Dropoff</p>
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-snug truncate font-normal">
                                {ride.dropoff.address}
                            </p>
                        </div>
                    </div>
                </div>

                {/* 3. Fare & Extras */}
                <div className="mb-6 bg-white dark:bg-slate-800/50 p-3 rounded border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-1">
                        <p className="text-[10px] text-slate-400 font-medium">Est. fare</p>
                        <p className="text-lg font-medium text-slate-900 dark:text-slate-100">₹{ride.fare}</p>
                    </div>
                    {ride.notes && (
                        <div className="flex items-start gap-1.5 pt-2 border-t border-slate-50 dark:border-slate-700/50">
                            <AlertCircle size={10} className="text-amber-500 mt-0.5 shrink-0" />
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 italic leading-tight">
                                "{ride.notes}"
                            </p>
                        </div>
                    )}
                </div>

                {/* 4. Actions */}
                <div className="mt-auto grid grid-cols-2 gap-3">
                    <button
                        onClick={onDecline}
                        className="h-10 rounded border border-slate-200 hover:bg-slate-50 text-slate-600 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-300 text-sm font-medium transition-colors"
                    >
                        Reject
                    </button>
                    <button
                        onClick={onAccept}
                        className="h-10 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors"
                    >
                        Accept ride
                    </button>
                </div>
            </div>
        </div>
    );
};
