import React from 'react';
import { Clock, Ticket, Calendar } from 'lucide-react';
import { useRouter } from 'next/router';

interface Trip {
    id: string;
    pickupLocation?: string;
    dropLocation?: string;
    from?: string;
    to?: string;
    status: string;
    date: string;
    bookingTime?: string;
    fare: number;
    vehicleType: string;
}

interface RecentRidesProps {
    recentRides?: Trip[];
}

export const RecentRides: React.FC<RecentRidesProps> = ({ recentRides }) => {
    const router = useRouter();

    return (
        <div>
            <div className="flex items-center justify-between mb-4 px-1">
                <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <Clock size={20} className="text-slate-400" /> Recent Activity
                </h2>
                <button
                    onClick={() => router.push('/rider/history')}
                    className="text-xs font-bold text-[#1A3A86] dark:text-blue-400 hover:underline flex items-center gap-1 uppercase tracking-wider"
                >
                    View All History
                </button>
            </div>
            <div className="space-y-3">
                {recentRides && recentRides.length > 0 ? recentRides.map((ride) => (
                    <div
                        key={ride.id}
                        className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-2xl p-5 transition-all cursor-pointer shadow-sm group"
                        onClick={() => router.push(`/rider/history?trip=${ride.id}`)}
                    >
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-4 flex-1">
                                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 flex items-center justify-center rounded-2xl shrink-0 group-hover:bg-[#1A3A86] group-hover:text-white transition-colors">
                                    <Ticket size={20} className="text-slate-400 group-hover:text-white" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="font-bold text-slate-900 dark:text-white text-base">
                                            {ride.pickupLocation || ride.from} <span className="text-slate-300 px-1">→</span> {ride.dropLocation || ride.to}
                                        </p>
                                        <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold uppercase">{ride.status}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={12} />
                                            {new Date(ride.bookingTime || ride.date).toLocaleDateString()}
                                        </span>
                                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock size={12} />
                                            {new Date(ride.bookingTime || ride.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-black text-slate-900 dark:text-white">₹{ride.fare}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase">{ride.vehicleType}</p>
                            </div>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-8 text-slate-400 font-medium bg-slate-50 dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200">
                        No recent rides found.
                    </div>
                )}
            </div>
        </div>
    );
};
