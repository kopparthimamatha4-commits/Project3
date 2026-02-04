import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    MapPin, Clock, DollarSign, Star, Calendar, Navigation, ChevronRight,
    Filter, Search, Download, Share2
} from 'lucide-react';
import { MapContainer } from '@/components/map/MapContainer';
import { useRouter } from 'next/router';

interface Ride {
    id: string;
    from: string;
    fromAddress: string;
    fromCoords: { lat: number; lng: number };
    to: string;
    toAddress: string;
    toCoords: { lat: number; lng: number };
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
            fromCoords: { lat: 17.4435, lng: 78.3772 },
            to: 'Jubilee Hills',
            toAddress: 'Jubilee Hills, Hyderabad, Telangana',
            toCoords: { lat: 17.4326, lng: 78.4071 },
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
            fromCoords: { lat: 17.4156, lng: 78.4347 },
            to: 'Gachibowli',
            toAddress: 'Gachibowli, Hyderabad, Telangana',
            toCoords: { lat: 17.4400, lng: 78.3489 },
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
            fromCoords: { lat: 17.4483, lng: 78.3915 },
            to: 'Kukatpally',
            toAddress: 'Kukatpally, Hyderabad, Telangana',
            toCoords: { lat: 17.4948, lng: 78.3996 },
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
            fromCoords: { lat: 17.4399, lng: 78.4983 },
            to: 'Charminar',
            toAddress: 'Charminar, Old City, Hyderabad',
            toCoords: { lat: 17.3616, lng: 78.4747 },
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
            from: 'Kondapur',
            fromAddress: 'Kondapur, Hyderabad, Telangana',
            fromCoords: { lat: 17.4622, lng: 78.3568 },
            to: 'RGIA Airport',
            toAddress: 'Rajiv Gandhi International Airport, Shamshabad',
            toCoords: { lat: 17.2403, lng: 78.4294 },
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
                                    className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer group flex flex-col md:flex-row gap-6"
                                >
                                    {/* Content Area */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                                                    {ride.id}
                                                </span>
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${ride.status === 'completed'
                                                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                                                    : ride.status === 'cancelled'
                                                        ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800'
                                                        : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                                                    }`}>
                                                    {ride.status}
                                                </span>
                                            </div>
                                            <div className="text-right flex flex-col items-end shrink-0">
                                                <div className="flex items-start gap-0.5">
                                                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 mt-1">₹</span>
                                                    <span className="text-xl font-bold text-slate-700 dark:text-slate-200 tabular-nums tracking-tighter leading-none">
                                                        {ride.amount.replace('₹', '')}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 mt-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-800/50 rounded-md border border-slate-100 dark:border-slate-800">
                                                    <p className="text-[9px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">{ride.time}</p>
                                                    <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                                    <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider">{ride.date}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Route */}
                                        <div className="flex items-start gap-4 mb-5">
                                            <div className="flex flex-col items-center pt-1 shrink-0">
                                                <div className="w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white"></div>
                                                <div className="w-0.5 h-10 border-l-2 border-dashed border-slate-200 dark:border-slate-700 my-1"></div>
                                                <MapPin size={14} className="text-red-500" />
                                            </div>
                                            <div className="flex-1 space-y-4">
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                                                        {ride.from}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-xs">
                                                        {ride.fromAddress}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                                                        {ride.to}
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-xs">
                                                        {ride.toAddress}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/50">
                                            <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">
                                                <span className="flex items-center gap-1.5">
                                                    <Navigation size={14} className="text-slate-400" />
                                                    {ride.distance}
                                                </span>
                                                {ride.status === 'completed' && (
                                                    <span className="flex items-center gap-1.5">
                                                        <Star size={14} className="text-amber-500 fill-amber-500" />
                                                        {ride.driverRating}
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                                View Details
                                                <ChevronRight size={14} />
                                            </span>
                                        </div>
                                    </div>

                                    {/* Map Area */}
                                    <div className="w-full md:w-[320px] h-36 md:h-auto rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-inner group-hover:border-blue-200 dark:group-hover:border-blue-900 transition-colors relative shrink-0">
                                        <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-t from-slate-900/10 to-transparent"></div>
                                        <MapContainer
                                            pickup={{ ...ride.fromCoords, name: ride.from }}
                                            dropoff={{ ...ride.toCoords, name: ride.to }}
                                            routeStatus="history"
                                            className="h-full w-full"
                                            theme="rider"
                                        />
                                        {/* Overlay with subtle label - Matching example style */}
                                        <div className="absolute top-2 right-2 z-10 px-1.5 py-0.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm rounded-md text-[8px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tight shadow-sm border border-slate-100 dark:border-slate-800">
                                            {ride.from} → {ride.to}
                                        </div>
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
