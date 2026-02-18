import React, { useState, useEffect } from 'react';
import { User, Car } from 'lucide-react';
import dynamic from 'next/dynamic';

const PremiumRoutePreview = dynamic(() => import('@/components/map/PremiumRoutePreview'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-sky-50 animate-pulse" />
});

interface RiderInfo {
    id: string;
    name: string;
    profileImage?: string;
    rating: number;
    totalTrips: number;
    phone?: string;
}

interface VehicleInfo {
    type: string;
    model?: string;
    number?: string;
    image?: string;
    transmission?: string;
}

interface LocationInfo {
    lat: number;
    lng: number;
    name: string;
    address: string;
}

interface IncomingRequestPanelProps {
    onAccept: () => void;
    onDecline: () => void;
    ride: {
        tripId: string;
        rider: RiderInfo;
        vehicle: VehicleInfo;
        vehicleType?: string;
        pickup: LocationInfo & { distanceFromDriver?: string };
        dropoff: LocationInfo;
        fare: number;
        distance: number;
        duration: number;
        paymentMethod: 'cash' | 'online' | 'wallet';
        rideType?: string;
        notes?: string;
        createdAt: string;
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
        <div className="flex flex-col h-full w-full bg-white">
            {/* Progress Bar */}
            <div className="h-1 w-full bg-slate-100">
                <div
                    className={`h-full transition-all duration-1000 ease-linear ${timeLeft < 10 ? 'bg-red-500' : 'bg-blue-500'
                        }`}
                    style={{ width: `${progressPercentage}%` }}
                />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col p-4 overflow-y-auto">

                {/* Header */}
                <div className="mb-3">
                    <p className="text-[10px] text-slate-500 mb-2">New ride request</p>

                    {/* Rider Profile */}
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 rounded-full bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-100">
                            {ride.rider.profileImage ? (
                                <img
                                    src={ride.rider.profileImage.startsWith('http') ? ride.rider.profileImage : (ride.rider.profileImage.startsWith('/') ? ride.rider.profileImage : `/uploads/${ride.rider.profileImage}`)}
                                    alt={ride.rider.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = "/rider-app-assets/user-avatar.png";
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <User size={20} className="text-slate-400" />
                                </div>
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <h3 className="text-[15px] font-semibold text-slate-900 truncate uppercase">
                                {ride.rider?.name || 'Rider'}
                            </h3>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[11px] text-slate-600 font-medium">
                                    ★ {(ride.rider?.rating || 5.0).toFixed(1)}
                                </span>
                                <span className="text-[10px] text-slate-300">•</span>
                                <span className="text-[11px] text-slate-500">
                                    {ride.rider?.totalTrips || 0} trips
                                </span>
                            </div>
                        </div>

                        <div className="text-right">
                            <p className="text-xl font-bold text-slate-900 leading-tight">₹{ride.fare || 0}</p>
                            <p className="text-[9px] text-slate-400 uppercase tracking-wider">Estimated</p>
                        </div>
                    </div>
                </div>

                {/* Vehicle Details */}
                <div className="mb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold text-slate-400">
                            Rider vehicle
                        </span>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    <div className="flex items-center justify-between bg-slate-50/50 p-4 rounded-2xl border border-slate-100 shadow-sm transition-all">
                        <div className="flex-1 min-w-0 pr-2">
                            <p className="text-[15px] font-bold text-slate-900 leading-tight">
                                {ride.vehicle?.type || ride.vehicleType || 'Standard'}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1">
                                {ride.vehicle?.model ? (
                                    <span className="text-[13px] text-slate-600 font-medium truncate">
                                        {ride.vehicle.model}
                                    </span>
                                ) : (
                                    <span className="text-[13px] text-slate-400 italic">No model info</span>
                                )}
                                <span className="text-slate-300">|</span>
                                <span className="text-[12px] text-slate-500 capitalize">
                                    {ride.vehicle?.transmission || 'Any'}
                                </span>
                            </div>
                        </div>

                        <div className="w-12 h-12 rounded-xl bg-white overflow-hidden flex-shrink-0 border border-slate-200 p-0.5 flex items-center justify-center shadow-inner">
                            {ride.vehicle?.image ? (
                                <img
                                    src={ride.vehicle.image.startsWith('http') ? ride.vehicle.image : (ride.vehicle.image.startsWith('/') ? ride.vehicle.image : `/uploads/${ride.vehicle.image}`)}
                                    alt="Vehicle"
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                        (e.target as any).parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-slate-50"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-slate-300"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg></div>';
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-slate-50">
                                    <Car size={20} className="text-slate-300" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Trip Details */}
                <div className="mb-3">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-semibold text-slate-500 tracking-tight">
                            Trip details
                        </span>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <p className="text-[9px] text-slate-400 mb-0.5">Distance</p>
                            <p className="text-xs text-slate-800 font-medium">{ride.distance || 0} km</p>
                        </div>
                        <div>
                            <p className="text-[9px] text-slate-400 mb-0.5">Duration</p>
                            <p className="text-xs text-slate-800 font-medium">{ride.duration || 0} min</p>
                        </div>
                        <div>
                            <p className="text-[9px] text-slate-400 mb-0.5">Payment</p>
                            <p className="text-xs text-slate-800 font-medium capitalize">{ride.paymentMethod || 'cash'}</p>
                        </div>
                    </div>
                </div>

                {/* Route */}
                <div className="mb-3">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-semibold text-slate-500 tracking-tight">
                            Route
                        </span>
                        <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    <div className="space-y-2.5">
                        {/* Pickup */}
                        <div className="flex items-start gap-2.5">
                            <div className="w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white flex-shrink-0 mt-1" />
                            <div className="flex-1 min-w-0">
                                <p className="text-[9px] text-slate-400 mb-0.5 font-medium tracking-tight">Pickup</p>
                                <p className="text-[11px] text-slate-800 leading-tight font-medium">
                                    {ride.pickup.name || ride.pickup.address}
                                </p>
                            </div>
                        </div>

                        {/* Dropoff */}
                        <div className="flex items-start gap-2.5">
                            <div className="w-2.5 h-2.5 rounded-full border-2 border-red-500 bg-white flex-shrink-0 mt-1" />
                            <div className="flex-1 min-w-0">
                                <p className="text-[9px] text-slate-400 mb-0.5 font-medium tracking-tight">Dropoff</p>
                                <p className="text-[11px] text-slate-800 leading-tight font-medium">
                                    {ride.dropoff.name || ride.dropoff.address}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-auto pt-4">
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={onDecline}
                            className="h-10 rounded-lg bg-slate-100 text-slate-600 text-[13px] font-semibold transition-colors border border-slate-200/50"
                        >
                            Reject
                        </button>
                        <button
                            onClick={onAccept}
                            className="h-10 rounded-lg bg-[#005F4E] text-white text-[13px] font-semibold transition-none shadow-none"
                        >
                            Accept
                        </button>
                    </div>
                    <p className="text-center text-[10px] text-slate-400 font-medium mt-2.5">
                        {timeLeft}s remaining
                    </p>
                </div>
            </div>
        </div>
    );
};
