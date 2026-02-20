import React, { useState, useEffect } from 'react';
import { User, MessageCircle, Phone, Star, Share2, Navigation } from 'lucide-react';

interface DriverInfo {
    name: string;
    image?: string;
    rating?: number;
    tripsCount?: number;
    phone?: string;
    vehicle?: {
        model?: string;
        number?: string;
        color?: string;
        type?: string;
        image?: string;
    };
}

interface RiderDriverAssignedProps {
    driver: DriverInfo;
    otp: string;
    eta?: string;
    distance?: string;
    pickup: string;
    dropoff: string;
    fare: number;
    rideDistance?: string;
    onCall: () => void;
    onMessage: () => void;
    onCancel: (reason: string) => void;
    onShare: () => void;
}

export const RiderDriverAssigned: React.FC<RiderDriverAssignedProps> = ({
    driver,
    otp,
    eta = "5 mins",
    distance = "2 km",
    pickup,
    dropoff,
    fare,
    rideDistance,
    onCall,
    onMessage,
    onCancel,
    onShare
}) => {

    const [imgError, setImgError] = useState(false);

    const resolveUrl = (url?: string) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        if (url.startsWith('/')) return url;
        return `/uploads/${url}`;
    };

    const imageSrc = resolveUrl(driver.image);

    useEffect(() => { setImgError(false); }, [imageSrc]);

    return (
        // ABSOLUTE INSET-0 to cover parent padding and mimic driver-side full panel
        <div className="absolute inset-0 bg-white flex flex-col font-sans overflow-hidden z-20">

            {/* HEADER: Driver Status + ETA/Distance */}
            {/* RIDER THEME: Blue instead of Green */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-white shrink-0">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 shadow-[0_0_0_2px_rgba(59,130,246,0.2)]"></div>
                    <p className="text-[13px] text-blue-600 font-medium tracking-wide">
                        Driver on the way
                    </p>
                </div>
                <div className="flex flex-col items-end">
                    <p className="text-[13px] text-slate-900 font-medium leading-none mb-0.5">
                        {eta}
                    </p>
                    <p className="text-[10px] text-slate-400 leading-none">
                        {distance} away
                    </p>
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex-1 flex flex-col justify-between px-5 py-3 overflow-hidden">

                {/* DRIVER INFO & VEHICLE */}
                <div className="flex flex-col gap-3 shrink-0">

                    <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-100 overflow-hidden shrink-0 flex items-center justify-center text-slate-400">
                            {imageSrc && !imgError ? (
                                <img
                                    src={imageSrc}
                                    alt={driver.name}
                                    className="w-full h-full object-cover"
                                    onError={() => setImgError(true)}
                                />
                            ) : (
                                <User size={20} strokeWidth={2} />
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                                <h2 className="text-[15px] font-medium text-slate-900 leading-tight mb-0.5">
                                    {driver.name}
                                </h2>
                                {/* RIDER THEME: Blue OTP Badge */}
                                <p className="text-[13px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                    OTP {otp}
                                </p>
                            </div>
                            <div className="flex items-center gap-1">
                                <Star size={11} className="text-amber-500 fill-amber-500" />
                                <span className="text-[12px] text-amber-500 font-medium">
                                    {(driver.rating || 5).toFixed(1)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg px-3 py-2.5 flex items-center gap-3 border border-slate-100/50 shrink-0">
                        {/* Vehicle Image */}
                        <div className="w-10 h-10 rounded-full bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                            {driver.vehicle?.image ? (
                                <img src={resolveUrl(driver.vehicle.image) || ''} alt="Vehicle" className="w-full h-full object-cover" />
                            ) : (
                                <Navigation size={20} className="text-slate-300 rotate-45" />
                            )}
                        </div>

                        <div className="flex-1 flex items-center justify-between min-w-0">
                            <div className="flex flex-col gap-0.5 min-w-0">
                                <span className="text-[10px] text-slate-400 font-normal tracking-wider uppercase">Vehicle</span>
                                <div className="flex items-center gap-2 text-[13px] text-slate-900 font-medium truncate">
                                    <span className="capitalize">{driver.vehicle?.model || 'Standard'}</span>
                                    <span className="text-slate-300">|</span>
                                    <span className="uppercase text-slate-600 text-[12px]">{driver.vehicle?.number || 'TS00XX0000'}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-0.5 shrink-0">
                                <div className="w-3 h-3 rounded-full border border-white shadow-sm" style={{ backgroundColor: (driver.vehicle?.color || 'Silver').toLowerCase() }}></div>
                                <span className="text-[10px] text-slate-400 font-normal capitalize">{driver.vehicle?.color || 'Silver'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ROUTE SECTION */}
                <div className="flex flex-col gap-2 relative py-1 shrink-0 justify-center flex-1">

                    {/* Removed dotted line as requested */}

                    <div className="flex item-start gap-3 relative z-10">
                        {/* RIDER THEME: Blue Pickup Dot */}
                        <div className="w-3.5 h-3.5 rounded-full bg-white border-[3px] border-blue-500 shrink-0 mt-0.5 shadow-sm"></div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 font-normal mb-0.5">Pickup</p>
                            <p className="text-[13px] text-slate-900 font-medium leading-tight truncate">
                                {pickup}
                            </p>
                        </div>
                    </div>

                    <div className="flex item-start gap-3 relative z-10">
                        <div className="w-3.5 h-3.5 rounded-full bg-white border-[3px] border-red-500 shrink-0 mt-0.5 shadow-sm"></div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 font-normal mb-0.5">Dropoff</p>
                            <p className="text-[13px] text-slate-900 font-medium leading-tight truncate">
                                {dropoff}
                            </p>
                        </div>
                    </div>
                </div>

                {/* STATS */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-50 shrink-0">
                    <div>
                        <p className="text-[10px] text-slate-400 font-normal">Distance</p>
                        <p className="text-[13px] text-slate-900 font-medium">
                            {rideDistance ? (String(rideDistance).toLowerCase().includes('km') ? rideDistance : `${rideDistance} km`) : '0 km'}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-normal">Fare</p>
                        <p className="text-[13px] text-slate-900 font-medium">
                            ₹{fare}
                        </p>
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <div className="p-4 border-t border-slate-100 bg-white shrink-0">
                <div className="flex items-center gap-2">

                    <button
                        onClick={onCall}
                        className="w-12 h-11 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                        <Phone size={18} />
                    </button>

                    <button
                        onClick={onMessage}
                        className="w-12 h-11 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                        <MessageCircle size={18} />
                    </button>

                    <button
                        onClick={onShare}
                        className="w-12 h-11 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                        <Share2 size={18} />
                    </button>

                    <button
                        onClick={() => onCancel('User requested cancel')}
                        className="flex-1 h-11 rounded-xl bg-blue-600 text-white font-medium text-[13px] hover:bg-blue-700 transition-colors shadow-sm"
                    >
                        Cancel
                    </button>

                </div>
            </div>

        </div>
    );
};
