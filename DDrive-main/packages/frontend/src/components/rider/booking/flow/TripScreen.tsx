import React, { useState, useEffect } from 'react';
import { Shield, Phone, MessageSquare, Share2, MapPin } from 'lucide-react';
import type { Driver, Location } from '../BookingPanel';

interface TripScreenProps {
    driver: Driver;
    pickup: Location;
    dropoff: Location;
    eta: string;
    onEndSession: () => void;
}

export const TripScreen: React.FC<TripScreenProps> = ({ driver, pickup, dropoff, eta, onEndSession }) => {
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
            <div className="flex-1 p-6 flex flex-col justify-end">
                {/* Trip Card */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-50 dark:border-slate-800">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">In Progress</span>
                        </div>
                        <div className="font-mono font-bold text-slate-900 dark:text-white text-lg">
                            {formatTime(elapsed)}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                            {/* @ts-ignore */}
                            <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Dropping at {dropoff.name}</p>
                        </div>
                    </div>

                    {/* Bottom Actions */}
                    <div className="grid grid-cols-4 gap-4 mb-6">
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <Shield size={20} />
                            </div>
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Safety</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <Share2 size={20} />
                            </div>
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Share</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <MessageSquare size={20} />
                            </div>
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Chat</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 group-hover:bg-[#1A3A86] dark:group-hover:bg-blue-600 group-hover:text-white rounded-2xl flex items-center justify-center transition-all text-slate-600 dark:text-slate-400">
                                <Phone size={20} />
                            </div>
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Call</span>
                        </button>
                        <button onClick={onEndSession} className="flex flex-col items-center gap-2 group col-span-4 mt-2">
                            <div className="w-full py-3 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl flex items-center justify-center transition-all font-bold text-sm">
                                End Session
                            </div>
                        </button>
                    </div>

                    <div className="bg-[#F0F4F5] dark:bg-slate-800 p-3 rounded-xl flex items-center gap-3">
                        <MapPin size={18} className="text-[#20B59A] dark:text-teal-400" />
                        <div className="flex-1">
                            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">Destination</p>
                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{dropoff.address}</p>
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{eta}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
