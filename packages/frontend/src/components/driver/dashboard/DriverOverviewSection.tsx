import React from 'react';
import { IndianRupee, Target, Clock, Star, Zap, ChevronRight, Navigation, Calendar } from 'lucide-react';
import { useRouter } from 'next/router';

interface DriverOverviewSectionProps {
    earnings: { today: number; week: number };
    trips: number;
    hours: number;
    rating: number;
    busyArea?: string;
}

export const DriverOverviewSection: React.FC<DriverOverviewSectionProps> = ({
    earnings, trips, hours, rating, busyArea = "Hitech City"
}) => {
    const router = useRouter();

    // Dummy Recent Rides Data
    const recentRides = [
        { id: 1, time: '10:30 AM', from: 'Kondapur', to: 'Hitech City', fare: 145 },
        { id: 2, time: '09:15 AM', from: 'Jubilee Hills', to: 'Banjara Hills', fare: 210 },
    ];

    return (
        <div className="mt-4 flex flex-col gap-3">

            {/* 1. Today's Earnings Section */}
            <div className="relative overflow-hidden bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/10 transition-all"></div>

                <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                            <IndianRupee size={16} />
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Today's Earnings</h3>
                    </div>
                    <button
                        onClick={() => router.push('/driver/earnings')}
                        className="text-[10px] font-bold text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors uppercase tracking-wider flex items-center gap-1"
                    >
                        History <ChevronRight size={12} />
                    </button>
                </div>

                <div className="relative z-10">
                    <div className="flex items-baseline gap-2">
                        <h4 className="text-3xl font-black text-slate-900 dark:text-white">₹{earnings.today}</h4>
                        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded-md">+₹240 last hr</span>
                    </div>
                </div>
            </div>

            {/* 2. Recent Rides Section */}
            <div className="relative overflow-hidden bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                            <Navigation size={16} />
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Recent Rides</h3>
                    </div>
                    <button
                        onClick={() => router.push('/driver/rides')}
                        className="text-[10px] font-bold text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-wider flex items-center gap-1"
                    >
                        All Rides <ChevronRight size={12} />
                    </button>
                </div>

                <div className="space-y-3 relative z-10">
                    {recentRides.map((ride) => (
                        <div key={ride.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer group/ride">
                            <div>
                                <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                                    <span>{ride.time}</span>
                                    <span className="w-0.5 h-0.5 rounded-full bg-slate-300"></span>
                                    <span className="text-slate-400 font-normal">#{1000 + ride.id}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px]">
                                    <span className="truncate max-w-[80px] text-slate-500">{ride.from}</span>
                                    <ChevronRight size={10} className="text-slate-300" />
                                    <span className="truncate max-w-[80px] text-slate-900 dark:text-white font-medium">{ride.to}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900 dark:text-white">₹{ride.fare}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Performance Stats Section */}
            <div className="relative overflow-hidden bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                            <Target size={16} />
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Performance</h3>
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-2 relative z-10">
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">Accept</span>
                        <span className="text-lg font-black text-slate-900 dark:text-white">98%</span>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">Rating</span>
                        <span className="text-lg font-black text-slate-900 dark:text-white flex items-center justify-center gap-0.5">
                            {rating} <span className="text-yellow-500 text-sm">★</span>
                        </span>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">Trips</span>
                        <span className="text-lg font-black text-slate-900 dark:text-white">{trips}</span>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-1">Hours</span>
                        <span className="text-lg font-black text-slate-900 dark:text-white">{hours}h</span>
                    </div>
                </div>
            </div>

            {/* Busy Area Banner */}
            <div className="p-3 rounded-xl border border-emerald-100 dark:border-emerald-900/20 bg-emerald-50/50 dark:bg-emerald-900/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <Zap size={16} className="text-emerald-600 fill-emerald-600 animate-pulse" />
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        High demand in <span className="font-bold text-emerald-700 dark:text-emerald-400">{busyArea}</span>
                    </p>
                </div>
                <button className="text-[10px] font-bold text-emerald-700 hover:underline uppercase tracking-wide">Navigate</button>
            </div>

        </div>
    );
};
