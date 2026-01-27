import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    MapPin, Clock, DollarSign, Star, Calendar, Navigation, ChevronRight,
    Filter, Search, Download, Share2
} from 'lucide-react';
import { useRouter } from 'next/router';

interface Ride {
    id: string;
    from: string;
    fromAddress: string;
    to: string;
    toAddress: string;
    date: string;
    time: string;
    amount: string;
    distance: string;
    duration: string;
    status: 'completed' | 'cancelled' | 'scheduled';
    driver: string;
    driverRating: number;
    vehicleType: string;
    paymentMethod: string;
}

export default function RiderRides() {
    const router = useRouter();
    const [filter, setFilter] = useState<'all' | 'completed' | 'cancelled' | 'scheduled'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const rides: Ride[] = [
        {
            id: 'R-1234',
            from: 'Hitech City',
            fromAddress: 'Hitech City, Hyderabad, Telangana',
            to: 'Jubilee Hills',
            toAddress: 'Jubilee Hills, Hyderabad, Telangana',
            date: 'Dec 19, 2025',
            time: '5:30 PM',
            amount: '₹245',
            distance: '8.5 km',
            duration: '25 min',
            status: 'completed',
            driver: 'Rajesh Kumar',
            driverRating: 4.8,
            vehicleType: 'Sedan',
            paymentMethod: 'Wallet'
        },
        {
            id: 'R-1233',
            from: 'Banjara Hills',
            fromAddress: 'Banjara Hills, Hyderabad, Telangana',
            to: 'Gachibowli',
            toAddress: 'Gachibowli, Hyderabad, Telangana',
            date: 'Dec 18, 2025',
            time: '6:45 PM',
            amount: '₹320',
            distance: '12.3 km',
            duration: '35 min',
            status: 'completed',
            driver: 'Suresh Reddy',
            driverRating: 4.9,
            vehicleType: 'SUV',
            paymentMethod: 'UPI'
        },
        {
            id: 'R-1232',
            from: 'Madhapur',
            fromAddress: 'Madhapur, Hyderabad, Telangana',
            to: 'Kukatpally',
            toAddress: 'Kukatpally, Hyderabad, Telangana',
            date: 'Dec 17, 2025',
            time: '2:15 PM',
            amount: '₹180',
            distance: '6.2 km',
            duration: '20 min',
            status: 'completed',
            driver: 'Venkat Rao',
            driverRating: 4.7,
            vehicleType: 'Hatchback',
            paymentMethod: 'Cash'
        },
        {
            id: 'R-1231',
            from: 'Secunderabad',
            fromAddress: 'Secunderabad Railway Station, Hyderabad',
            to: 'Charminar',
            toAddress: 'Charminar, Old City, Hyderabad',
            date: 'Dec 16, 2025',
            time: '11:00 AM',
            amount: '₹150',
            distance: '5.8 km',
            duration: '18 min',
            status: 'cancelled',
            driver: 'Mohammed Ali',
            driverRating: 4.6,
            vehicleType: 'Sedan',
            paymentMethod: 'Wallet'
        },
        {
            id: 'R-1230',
            from: 'Your Home',
            fromAddress: 'Kondapur, Hyderabad, Telangana',
            to: 'RGIA Airport',
            toAddress: 'Rajiv Gandhi International Airport, Shamshabad',
            date: 'Dec 20, 2025',
            time: '6:00 AM',
            amount: '₹500',
            distance: '28 km',
            duration: '45 min',
            status: 'scheduled',
            driver: 'To be assigned',
            driverRating: 0,
            vehicleType: 'Sedan',
            paymentMethod: 'Wallet'
        }
    ];

    const filteredRides = rides.filter(ride => {
        const matchesFilter = filter === 'all' || ride.status === filter;
        const matchesSearch = searchQuery === '' ||
            ride.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ride.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ride.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const stats = {
        total: rides.length,
        completed: rides.filter(r => r.status === 'completed').length,
        cancelled: rides.filter(r => r.status === 'cancelled').length,
        scheduled: rides.filter(r => r.status === 'scheduled').length
    };

    const handleRideClick = (rideId: string) => {
        router.push(`/rider/rides/${rideId}`);
    };

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
            {/* Header */}
            <div className="relative p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Rides</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        View and manage your ride history
                    </p>
                </div>

                {/* Polished Premium Wave Blob */}
                <div className="absolute top-0 right-0 h-full w-1/2 pointer-events-none overflow-hidden">
                    <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full absolute top-0 right-0 text-sky-100/50 dark:text-sky-900/20 fill-current">
                        <defs>
                            <linearGradient id="header-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" className="stop-sky-50 dark:stop-blue-900" style={{ stopColor: 'rgb(224 242 254)' }} />
                                <stop offset="100%" className="stop-blue-100 dark:stop-blue-800" style={{ stopColor: 'rgb(219 234 254)' }} />
                            </linearGradient>
                        </defs>
                        <path d="M500 0H0C20 60 120 180 280 140C400 110 460 200 500 200V0Z" fill="url(#header-gradient)" />
                    </svg>


                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5">
                {/* Single Encompassing Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                    {/* Stats Section */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Ride Statistics</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Total Rides</p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800">
                                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Completed</p>
                                <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">{stats.completed}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800">
                                <p className="text-xs font-semibold text-red-600 dark:text-red-400 mb-1">Cancelled</p>
                                <p className="text-2xl font-bold text-red-900 dark:text-red-400">{stats.cancelled}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
                                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">Scheduled</p>
                                <p className="text-2xl font-bold text-blue-900 dark:text-blue-400">{stats.scheduled}</p>
                            </div>
                        </div>
                    </div>

                    {/* Search & Filter Section */}
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex flex-col md:flex-row gap-3">
                            {/* Search */}
                            <div className="flex-1 relative">
                                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search by location or ride ID..."
                                    className="w-full pl-10 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                />
                            </div>

                            {/* Filter Tabs */}
                            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                                {(['all', 'completed', 'cancelled', 'scheduled'] as const).map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFilter(f)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filter === f
                                            ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        {f.charAt(0).toUpperCase() + f.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rides List */}
                <div className="p-6">
                    {filteredRides.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                                <Navigation size={32} className="text-slate-400" />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">No rides found</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                {searchQuery ? 'Try a different search term' : 'No rides match your filter'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredRides.map((ride) => (
                                <div
                                    key={ride.id}
                                    onClick={() => handleRideClick(ride.id)}
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer group"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                                {ride.id}
                                            </span>
                                            <span className={`text-xs font-medium px-2 py-0.5 rounded ${ride.status === 'completed'
                                                ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                : ride.status === 'cancelled'
                                                    ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                }`}>
                                                {ride.status.charAt(0).toUpperCase() + ride.status.slice(1)}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-slate-900 dark:text-white">{ride.amount}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{ride.date}</p>
                                        </div>
                                    </div>

                                    {/* Route */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="flex flex-col items-center pt-0.5">
                                            <MapPin size={16} className="text-emerald-600 dark:text-emerald-400" />
                                            <div className="w-0.5 h-8 bg-slate-200 dark:bg-slate-700 my-1"></div>
                                            <MapPin size={16} className="text-red-600 dark:text-red-400" />
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                    {ride.from}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    {ride.fromAddress}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                    {ride.to}
                                                </p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                    {ride.toAddress}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                                        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} />
                                                {ride.time}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Navigation size={14} />
                                                {ride.distance}
                                            </span>
                                            {ride.status === 'completed' && (
                                                <span className="flex items-center gap-1">
                                                    <Star size={14} className="text-yellow-500" />
                                                    {ride.driverRating}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-xs text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            View Details
                                            <ChevronRight size={14} />
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>

    );
}

RiderRides.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
