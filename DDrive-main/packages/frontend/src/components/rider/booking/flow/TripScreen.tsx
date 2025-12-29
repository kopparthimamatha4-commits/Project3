import React, { useState, useEffect } from 'react';
import { Shield, Phone, MessageSquare, Share2, MapPin } from 'lucide-react';
// Re-defining interfaces locally to avoid circular dependencies or import errors
interface Location {
    name: string;
    lat: number;
    lng: number;
    address: string;
}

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
}

interface TripScreenProps {
    driver: Driver;
    pickup: Location;
    dropoff: Location;
    eta: string;
    onEndSession: () => void;
    onSafety?: () => void;
    onShare?: () => void;
    onChat?: () => void;
    onCall?: () => void;
}

export const TripScreen: React.FC<TripScreenProps> = ({
    driver, pickup, dropoff, eta, onEndSession,
    onSafety, onShare, onChat, onCall
}) => {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setElapsed(e => e + 1), 1000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (secs: number) => {
        const h = Math.floor(secs / 3600);
        const m = Math.floor((secs % 3600) / 60);
        const s = secs % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-500 font-sans transition-colors duration-300">

            {/* Main Content */}
            <div className="flex-1 p-4 flex flex-col justify-end">
                {/* Trip Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-50 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">In Progress</span>
                        </div>
                        <div className="font-mono font-bold text-slate-900 dark:text-white text-base">
                            {formatTime(elapsed)}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                            {/* @ts-ignore */}
                            <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Dropping at {dropoff.name}</p>
                        </div>
                    </div>

                    {/* Bottom Actions - Compact Grid */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                        <button onClick={onSafety} className="flex flex-col items-center gap-1 group">
                            <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <Shield size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Safety</span>
                        </button>
                        <button onClick={onShare} className="flex flex-col items-center gap-1 group">
                            <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <Share2 size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Share</span>
                        </button>
                        <button onClick={onChat} className="flex flex-col items-center gap-1 group">
                            <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <MessageSquare size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Chat</span>
                        </button>
                        <button onClick={onCall} className="flex flex-col items-center gap-1 group">
                            <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <Phone size={16} />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Call</span>
                        </button>
                    </div>

                    <div className="bg-[#F0F4F5] dark:bg-slate-800 p-2.5 rounded-lg flex items-center gap-3 mb-3">
                        <MapPin size={16} className="text-[#20B59A] dark:text-teal-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Destination</p>
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{dropoff.address}</p>
                        </div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white whitespace-nowrap">{eta}</span>
                    </div>

                    <button onClick={onEndSession} className="w-full py-2.5 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg flex items-center justify-center transition-all font-bold text-xs">
                        End Session
                    </button>
                </div>
            </div>
        </div>
    );
};
