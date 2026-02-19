import React, { useState, useEffect } from 'react';
import { User, MessageCircle, Phone, Star } from 'lucide-react';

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
    onCancel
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
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-white shrink-0">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 shadow-[0_0_0_2px_rgba(16,185,129,0.2)]"></div>
                    <p className="text-[13px] text-emerald-600 font-medium tracking-wide">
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
                            <h2 className="text-[15px] font-medium text-slate-900 leading-tight mb-0.5">
                                {driver.name}
                            </h2>
                            <div className="flex items-center gap-1">
                                <Star size={11} className="text-amber-500 fill-amber-500" />
                                <span className="text-[12px] text-amber-500 font-medium">
                                    {(driver.rating || 5).toFixed(1)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* VEHICLE CARD */}
                    <div className="bg-slate-50 rounded-lg px-3 py-2.5 flex items-center justify-between border border-slate-100/50 shrink-0">
                        <div className="flex flex-col gap-0.5 min-w-0 flex-1 mr-4">
                            <span className="text-[10px] text-slate-400 font-normal uppercase tracking-wider">
                                Vehicle
                            </span>
                            <div className="flex items-center gap-2 text-[13px] text-slate-900 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                                <span className="capitalize shrink-0">{driver.vehicle?.model || 'Std'}</span>
                                <span className="text-slate-300 shrink-0">|</span>
                                <span className="uppercase whitespace-nowrap overflow-hidden text-ellipsis">
                                    {driver.vehicle?.number || 'TS09AB1234'}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-0.5 shrink-0">
                            <div
                                className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                                style={{ backgroundColor: (driver.vehicle?.color || 'silver').toLowerCase() }}
                            />
                            <span className="text-[10px] text-slate-400 font-normal capitalize">
                                {driver.vehicle?.color || 'White'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* ROUTE SECTION */}
                <div className="flex flex-col gap-4 relative py-1 flex-1 justify-center">

                    <div className="absolute left-[6px] top-[10px] bottom-[10px] w-[1px] border-l border-dashed border-slate-300"></div>

                    <div className="flex item-start gap-3 relative z-10">
                        <div className="w-3.5 h-3.5 rounded-full bg-white border-[3px] border-emerald-500 shrink-0 mt-0.5 shadow-sm"></div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 font-normal mb-0.5">Pickup</p>
                            <p className="text-[13px] text-slate-900 font-medium leading-tight truncate">
                                {pickup}
                            </p>
                            <p className="text-[11px] text-emerald-600 font-medium mt-0.5">
                                OTP {otp}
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
                            {rideDistance || '0 km'}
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
                        onClick={() => onCancel('User requested cancel')}
                        className="flex-1 h-11 rounded-xl bg-[#005F4E] text-white font-medium text-[13px] hover:bg-[#004d3e] transition-colors shadow-sm"
                    >
                        Cancel
                    </button>

                </div>
            </div>

        </div>
    );
};
