import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Calendar, MapPin, Navigation, Clock, CreditCard, ChevronRight, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Dummy Data
const TRIPS_DATA = [
    {
        id: "TR-8832",
        date: "Today, 10:23 AM",
        rider: "Rahul Sharma",
        pickup: "Hitech City, Hyderabad",
        drop: "Jubilee Hills, Hyderabad",
        fare: 285,
        status: "Completed",
        duration: "18 mins",
        distance: "5.2 km",
        rating: 5
    },
    {
        id: "TR-8831",
        date: "Today, 09:15 AM",
        rider: "Priya Singh",
        pickup: "Gachibowli, Hyderabad",
        drop: "Kondapur, Hyderabad",
        fare: 150,
        status: "Completed",
        duration: "12 mins",
        distance: "3.1 km",
        rating: 4
    },
    {
        id: "TR-8830",
        date: "Yesterday, 06:45 PM",
        rider: "Amit Kumar",
        pickup: "Madhapur, Hyderabad",
        drop: "Banjara Hills, Hyderabad",
        fare: 320,
        status: "Cancelled",
        duration: "0 mins",
        distance: "0 km",
        rating: 0
    },
    {
        id: "TR-8829",
        date: "Yesterday, 05:30 PM",
        rider: "Sneha Reddy",
        pickup: "Kukatpally, Hyderabad",
        drop: "Miyapur, Hyderabad",
        fare: 210,
        status: "Completed",
        duration: "22 mins",
        distance: "6.5 km",
        rating: 5
    }
];

export default function DriverTrips() {
    const [filter, setFilter] = useState('All');

    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500",
            Cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-500",
            Ongoing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-500"
        };
        return (
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${styles[status as keyof typeof styles] || styles.Completed}`}>
                {status}
            </span>
        );
    };

    return (
        <DriverLayout>
            <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Trip History</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                            View details of all your past rides.
                        </p>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by Rider or Trip ID"
                            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        />
                    </div>
                    <div className="flex gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                        {['All', 'Completed', 'Cancelled'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${filter === f
                                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Trip List */}
                <div className="space-y-4">
                    {TRIPS_DATA.map((trip) => (
                        <div key={trip.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 dark:border-slate-800/50 pb-4 mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500">
                                        {trip.rider.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{trip.rider}</p>
                                        <p className="text-[10px] text-slate-400 font-mono">{trip.date} • {trip.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <StatusBadge status={trip.status} />
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white">₹{trip.fare}</h3>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Route */}
                                <div className="flex-1 space-y-4">
                                    <div className="flex gap-3 relative">
                                        {/* Line connector */}
                                        <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800"></div>

                                        <div className="relative z-10 w-3 h-3 rounded-full bg-slate-900 dark:bg-slate-400 mt-1.5 shrink-0"></div>
                                        <div className="flex-1">
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">Pickup</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{trip.pickup}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 relative">
                                        <div className="relative z-10 w-3 h-3 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                                        <div className="flex-1">
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">Dropoff</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{trip.drop}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center gap-6 md:justify-end md:pl-6 md:border-l border-slate-100 dark:border-slate-800">
                                    <div>
                                        <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                                            <Clock size={14} />
                                            <span className="text-[10px] font-bold uppercase">Duration</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{trip.duration}</p>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                                            <Navigation size={14} />
                                            <span className="text-[10px] font-bold uppercase">Distance</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{trip.distance}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </DriverLayout>
    );
}
