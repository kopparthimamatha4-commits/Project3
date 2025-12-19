import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Search, MapPin, DollarSign, Clock, Star, Download, ChevronRight, ChevronDown, User, CreditCard, Navigation, Phone, Shield, FileText, IndianRupee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Trip {
    id: string;
    riderId: string;
    riderName: string;
    pickup: string;
    dropoff: string;
    date: string;
    time: string;
    fare: number;
    distance: string;
    duration: string;
    status: 'completed' | 'cancelled';
    rating?: number;
    paymentMethod: string;
}

const DUMMY_TRIPS: Trip[] = [
    {
        id: 'TRP001',
        riderId: 'R001',
        riderName: 'Rahul Sharma',
        pickup: 'Hitech City',
        dropoff: 'Jubilee Hills',
        date: '2025-12-18',
        time: '14:30',
        fare: 285,
        distance: '5.2 km',
        duration: '18 mins',
        status: 'completed',
        rating: 5,
        paymentMethod: 'Cash'
    },
    {
        id: 'TRP002',
        riderId: 'R002',
        riderName: 'Priya Reddy',
        pickup: 'Gachibowli',
        dropoff: 'Banjara Hills',
        date: '2025-12-18',
        time: '12:15',
        fare: 320,
        distance: '6.8 km',
        duration: '22 mins',
        status: 'completed',
        rating: 4,
        paymentMethod: 'UPI'
    },
    {
        id: 'TRP003',
        riderId: 'R003',
        riderName: 'Amit Kumar',
        pickup: 'Secunderabad Station',
        dropoff: 'RGIA Airport',
        date: '2025-12-17',
        time: '18:45',
        fare: 850,
        distance: '28.5 km',
        duration: '45 mins',
        status: 'completed',
        rating: 5,
        paymentMethod: 'Card'
    },
    {
        id: 'TRP004',
        riderId: 'R004',
        riderName: 'Sneha Patel',
        pickup: 'Madhapur',
        dropoff: 'Kondapur',
        date: '2025-12-17',
        time: '10:20',
        fare: 180,
        distance: '3.5 km',
        duration: '12 mins',
        status: 'cancelled',
        paymentMethod: 'Cash'
    }
];

export default function DriverHistory() {
    const [trips, setTrips] = useState<Trip[]>(DUMMY_TRIPS);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'cancelled'>('all');
    const [expandedTripId, setExpandedTripId] = useState<string | null>(null);

    const filteredTrips = trips.filter(trip => {
        const matchesSearch =
            trip.riderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.pickup.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.dropoff.toLowerCase().includes(searchQuery.toLowerCase()) ||
            trip.id.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesFilter = filterStatus === 'all' || trip.status === filterStatus;

        return matchesSearch && matchesFilter;
    });

    const totalEarnings = trips
        .filter(t => t.status === 'completed')
        .reduce((sum, t) => sum + t.fare, 0);

    const completedTrips = trips.filter(t => t.status === 'completed').length;

    const toggleTrip = (id: string, e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent potentially conflicting double clicks
        setExpandedTripId(expandedTripId === id ? null : id);
    };

    return (
        <DriverLayout>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
                {/* Header with Stats */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white px-6 py-8">
                    <div className="max-w-6xl mx-auto">
                        <h1 className="text-3xl font-black mb-6">Trip History</h1>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                                        <IndianRupee size={24} className="text-emerald-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/60 font-bold uppercase">Total Earnings</p>
                                        <p className="text-2xl font-black">₹{totalEarnings}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                                        <MapPin size={24} className="text-blue-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/60 font-bold uppercase">Completed Trips</p>
                                        <p className="text-2xl font-black">{completedTrips}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                                        <Star size={24} className="text-yellow-400" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/60 font-bold uppercase">Avg Rating</p>
                                        <p className="text-2xl font-black">4.8</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="max-w-6xl mx-auto px-6 py-6">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 mb-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Search */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by rider, location, or trip ID..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500/20"
                                />
                            </div>

                            {/* Filter */}
                            <div className="flex gap-2">
                                {(['all', 'completed', 'cancelled'] as const).map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => setFilterStatus(status)}
                                        className={`px-4 py-3 text-sm font-bold rounded-xl transition-all capitalize ${filterStatus === status
                                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>

                            {/* Export Button */}
                            <button className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/20">
                                <Download size={18} />
                                Export
                            </button>
                        </div>
                    </div>

                    {/* Trips List */}
                    {filteredTrips.length === 0 ? (
                        <div className="text-center py-16">
                            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MapPin size={32} className="text-slate-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No trips found</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Try adjusting your search or filters
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <AnimatePresence>
                                {filteredTrips.map((trip) => (
                                    <motion.div
                                        key={trip.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        onClick={(e) => toggleTrip(trip.id, e)}
                                        className={`bg-white dark:bg-slate-900 rounded-2xl border-2 transition-all cursor-pointer overflow-hidden ${expandedTripId === trip.id
                                            ? 'border-blue-500 dark:border-blue-500 shadow-xl shadow-blue-500/10 ring-2 ring-blue-500/20'
                                            : 'border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-lg'
                                            }`}
                                    >
                                        {/* Summarized Card Content */}
                                        <div className="p-5">
                                            <div className="flex items-center justify-between gap-4">
                                                {/* Trip Info */}
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <span className={`px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider ${trip.status === 'completed'
                                                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'
                                                            : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'
                                                            }`}>
                                                            {trip.status}
                                                        </span>
                                                        <span className="text-xs text-slate-400 font-bold">{trip.id}</span>
                                                        <span className="text-xs text-slate-300 dark:text-slate-600">•</span>
                                                        <span className="text-xs text-slate-400 font-medium">{trip.date} at {trip.time}</span>
                                                    </div>

                                                    <div className="mb-4">
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                                                {trip.pickup} <span className="text-slate-400 mx-1">→</span> {trip.dropoff}
                                                            </h3>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                                            <User size={14} />
                                                            <span>Rider: <span className="font-semibold text-slate-700 dark:text-slate-300">{trip.riderName}</span></span>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-6">
                                                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg">
                                                            <MapPin size={14} className="text-blue-500" />
                                                            {trip.distance}
                                                        </div>
                                                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg">
                                                            <Clock size={14} className="text-orange-500" />
                                                            {trip.duration}
                                                        </div>
                                                        {trip.rating && (
                                                            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg">
                                                                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                                                                {trip.rating}.0
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Fare & Toggle */}
                                                <div className="flex flex-col items-end gap-1">
                                                    <div className="text-right mb-2">
                                                        <p className="text-2xl font-black text-slate-900 dark:text-white">₹{trip.fare}</p>
                                                        <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wide">
                                                            {trip.paymentMethod}
                                                            <CreditCard size={12} />
                                                        </div>
                                                    </div>
                                                    <motion.div
                                                        animate={{ rotate: expandedTripId === trip.id ? 90 : 0 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        <ChevronRight size={24} className={`text-slate-300 dark:text-slate-600 ${expandedTripId === trip.id ? 'text-blue-500' : 'group-hover:text-blue-500'}`} />
                                                    </motion.div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Expanded Details Section */}
                                        <AnimatePresence>
                                            {expandedTripId === trip.id && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    className="border-t-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30"
                                                >
                                                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                                                        {/* Route Timeline */}
                                                        <div>
                                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                                                <Navigation size={16} className="text-blue-500" />
                                                                Journey Details
                                                            </h4>
                                                            <div className="space-y-0">
                                                                {/* Pickup Section */}
                                                                <div className="flex gap-4">
                                                                    {/* Timeline Column */}
                                                                    <div className="flex flex-col items-center w-4 shrink-0 pt-1">
                                                                        <div className="w-4 h-4 rounded-full border-4 border-white dark:border-slate-900 bg-emerald-500 shadow-sm z-10"></div>
                                                                        <div className="w-0.5 bg-slate-200 dark:bg-slate-700 grow -mt-1 -mb-6 relative z-0"></div>
                                                                    </div>
                                                                    {/* Content Column */}
                                                                    <div className="pb-8 grow">
                                                                        <p className="text-xs font-bold text-slate-400 mb-0.5">PICKUP • {trip.time}</p>
                                                                        <p className="text-base font-bold text-slate-900 dark:text-white">{trip.pickup}</p>
                                                                        <p className="text-xs text-slate-500 mt-1">Hitech City Main Rd, Cyber Towers</p>
                                                                    </div>
                                                                </div>

                                                                {/* Dropoff Section */}
                                                                <div className="flex gap-4">
                                                                    {/* Timeline Column */}
                                                                    <div className="flex flex-col items-center w-4 shrink-0 pt-1">
                                                                        <div className="w-4 h-4 rounded-full border-4 border-white dark:border-slate-900 bg-red-500 shadow-sm z-10"></div>
                                                                    </div>
                                                                    {/* Content Column */}
                                                                    <div className="grow">
                                                                        <p className="text-xs font-bold text-slate-400 mb-0.5">DROPOFF • Approx {trip.duration} later</p>
                                                                        <p className="text-base font-bold text-slate-900 dark:text-white">{trip.dropoff}</p>
                                                                        <p className="text-xs text-slate-500 mt-1">Road No 36, Jubilee Hills Checkpost</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Payment & Actions */}
                                                        <div className="space-y-6">
                                                            {/* Payment Breakdown */}
                                                            <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
                                                                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                                                    <FileText size={16} className="text-slate-500" />
                                                                    Payment Breakdown
                                                                </h4>
                                                                <div className="space-y-2 text-sm">
                                                                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                                                        <span>Trip Fare</span>
                                                                        <span>₹{(trip.fare * 0.85).toFixed(0)}</span>
                                                                    </div>
                                                                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                                                                        <span>Taxes & Fees</span>
                                                                        <span>₹{(trip.fare * 0.15).toFixed(0)}</span>
                                                                    </div>
                                                                    <div className="border-t border-slate-100 dark:border-slate-800 my-2 pt-2 flex justify-between font-bold text-slate-900 dark:text-white">
                                                                        <span>Total Paid</span>
                                                                        <span className="text-emerald-600 dark:text-emerald-400">₹{trip.fare}</span>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Action Buttons */}
                                                            <div className="flex gap-3">
                                                                <button className="flex-1 py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                                                                    <Shield size={16} className="text-slate-400" />
                                                                    Report Issue
                                                                </button>
                                                                <button className="flex-1 py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                                                                    <Phone size={16} className="text-slate-400" />
                                                                    Call Support
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            </div>
        </DriverLayout>
    );
}
