
import React, { useState, useEffect } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    MapPin, Calendar, Clock, Star, User, Search, Eye, Download, Filter, MapPinned,
    Wallet, CheckCircle, XCircle
} from 'lucide-react';
import { api } from '@/services/api';

interface Trip {
    id: string;
    date: string;
    time: string;
    pickup: string;
    dropoff: string;
    distance: string;
    duration: string;
    fare: number;
    status: 'completed' | 'cancelled';
    rating?: number;
    passenger: {
        name: string;
        phone: string;
    };
    paymentMethod: string;
}

const StatCard: React.FC<{
    label: string;
    value: string | number;
    icon: any;
    color: 'emerald' | 'blue' | 'purple' | 'yellow' | 'red';
}> = ({ label, value, icon: Icon, color }) => {
    const bgClasses = {
        emerald: 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800/20',
        blue: 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800/20',
        purple: 'bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-800/20',
        yellow: 'bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-800/20',
        red: 'bg-red-50/50 dark:bg-red-900/10 border-red-100 dark:border-red-800/20',
    };

    const iconColorClasses = {
        emerald: 'text-emerald-600 dark:text-emerald-400',
        blue: 'text-blue-600 dark:text-blue-400',
        purple: 'text-purple-600 dark:text-purple-400',
        yellow: 'text-yellow-600 dark:text-yellow-400',
        red: 'text-red-600 dark:text-red-400',
    };

    return (
        <div className={`relative overflow-hidden p-4 rounded-xl border ${bgClasses[color]}`}>
            <div className={`absolute -right-6 -bottom-6 opacity-[0.05] ${iconColorClasses[color]}`}>
                <Icon size={80} strokeWidth={1} />
            </div>

            <div className="relative z-10 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg bg-white/60 dark:bg-white/5 flex items-center justify-center shadow-sm ${iconColorClasses[color]}`}>
                    <Icon size={20} />
                </div>
                <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{label}</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{value}</p>
                </div>
            </div>
        </div>
    );
};

export default function TripHistory() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'completed' | 'cancelled'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchTripHistory();
    }, []);

    const fetchTripHistory = async () => {
        try {
            const data = await api.get('/drivers/trips/DRV-001/history');
            if (data.success) {
                setTrips(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch trip history:', error);
            setTrips(getDummyTrips());
        } finally {
            setLoading(false);
        }
    };

    const getDummyTrips = (): Trip[] => [
        {
            id: 'TRP-1234',
            date: new Date().toISOString(),
            time: '09:30 AM',
            pickup: 'Hitech City, Hyderabad',
            dropoff: 'Jubilee Hills, Hyderabad',
            distance: '8.5 km',
            duration: '22 min',
            fare: 285,
            status: 'completed',
            rating: 5,
            passenger: { name: 'Rajesh Kumar', phone: '+91 98765 43210' },
            paymentMethod: 'Cash'
        },
        {
            id: 'TRP-1233',
            date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            time: '02:15 PM',
            pickup: 'Banjara Hills, Hyderabad',
            dropoff: 'Gachibowli, Hyderabad',
            distance: '12.3 km',
            duration: '35 min',
            fare: 420,
            status: 'completed',
            rating: 4,
            passenger: { name: 'Priya Sharma', phone: '+91 98765 43211' },
            paymentMethod: 'UPI'
        },
        {
            id: 'TRP-1232',
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            time: '06:45 PM',
            pickup: 'Secunderabad Railway Station',
            dropoff: 'Kondapur, Hyderabad',
            distance: '15.7 km',
            duration: '42 min',
            fare: 550,
            status: 'completed',
            rating: 5,
            passenger: { name: 'Amit Patel', phone: '+91 98765 43212' },
            paymentMethod: 'Card'
        },
        {
            id: 'TRP-1231',
            date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            time: '11:20 AM',
            pickup: 'Madhapur, Hyderabad',
            dropoff: 'Kukatpally, Hyderabad',
            distance: '10.2 km',
            duration: '28 min',
            fare: 350,
            status: 'cancelled',
            passenger: { name: 'Sneha Reddy', phone: '+91 98765 43213' },
            paymentMethod: 'Cash'
        },
        {
            id: 'TRP-1230',
            date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
            time: '08:00 AM',
            pickup: 'Begumpet, Hyderabad',
            dropoff: 'Shamshabad Airport, Hyderabad',
            distance: '28.5 km',
            duration: '55 min',
            fare: 850,
            status: 'completed',
            rating: 5,
            passenger: { name: 'Vikram Singh', phone: '+91 98765 43214' },
            paymentMethod: 'UPI'
        },
        {
            id: 'TRP-1229',
            date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            time: '03:30 PM',
            pickup: 'Ameerpet, Hyderabad',
            dropoff: 'LB Nagar, Hyderabad',
            distance: '18.4 km',
            duration: '48 min',
            fare: 620,
            status: 'completed',
            rating: 4,
            passenger: { name: 'Deepak Verma', phone: '+91 98765 43215' },
            paymentMethod: 'Cash'
        },
        {
            id: 'TRP-1228',
            date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
            time: '07:15 PM',
            pickup: 'Dilsukhnagar, Hyderabad',
            dropoff: 'Miyapur, Hyderabad',
            distance: '22.1 km',
            duration: '52 min',
            fare: 720,
            status: 'completed',
            rating: 5,
            passenger: { name: 'Anita Desai', phone: '+91 98765 43216' },
            paymentMethod: 'Card'
        },
        {
            id: 'TRP-1227',
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            time: '10:45 AM',
            pickup: 'Uppal, Hyderabad',
            dropoff: 'Financial District, Hyderabad',
            distance: '16.8 km',
            duration: '40 min',
            fare: 580,
            status: 'completed',
            rating: 4,
            passenger: { name: 'Rahul Mehta', phone: '+91 98765 43217' },
            paymentMethod: 'UPI'
        }
    ];

    const handleViewDetails = (tripId: string) => {
        window.location.href = `/driver/trips/${tripId}`;
    };

    const handleDownloadInvoice = (tripId: string) => {
        alert(`Downloading invoice for trip ${tripId}`);
    };

    const filteredTrips = trips.filter(trip => {
        if (filter === 'completed' && trip.status !== 'completed') return false;
        if (filter === 'cancelled' && trip.status !== 'cancelled') return false;
        if (searchQuery && !trip.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !trip.pickup.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !trip.dropoff.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }
        return true;
    });

    const totalEarnings = filteredTrips.filter(t => t.status === 'completed').reduce((sum, trip) => sum + trip.fare, 0);
    const completedTrips = filteredTrips.filter(t => t.status === 'completed').length;
    const cancelledTrips = filteredTrips.filter(t => t.status === 'cancelled').length;
    const avgRating = filteredTrips.filter(t => t.rating).reduce((sum, t) => sum + (t.rating || 0), 0) / filteredTrips.filter(t => t.rating).length || 0;

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-3 border-emerald-200 dark:border-emerald-700 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Loading trip history...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Trip History</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        View and manage all your completed trips
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                        {/* Blob in Background */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                        {/* Stats Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Overview</h2>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <StatCard
                                    label="Total Earnings"
                                    value={`₹${totalEarnings}`}
                                    icon={Wallet}
                                    color="emerald"
                                />
                                <StatCard
                                    label="Completed Trips"
                                    value={completedTrips}
                                    icon={CheckCircle}
                                    color="blue"
                                />
                                <StatCard
                                    label="Cancelled Trips"
                                    value={cancelledTrips}
                                    icon={XCircle}
                                    color="red"
                                />
                                <StatCard
                                    label="Average Rating"
                                    value={avgRating.toFixed(1)}
                                    icon={Star}
                                    color="yellow"
                                />
                            </div>
                        </div>

                        {/* Filters Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Filters</h2>
                            <div className="flex flex-col md:flex-row gap-3">
                                {/* Search */}
                                <div className="flex-1">
                                    <div className="relative">
                                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="Search by trip ID or location..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-9 pr-3 py-2 text-sm rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-800"
                                        />
                                    </div>
                                </div>

                                {/* Status Filter */}
                                <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded p-1">
                                    {['all', 'completed', 'cancelled'].map((f) => (
                                        <button
                                            key={f}
                                            onClick={() => setFilter(f as any)}
                                            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${filter === f
                                                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white'
                                                : 'text-slate-600 dark:text-slate-400'
                                                }`}
                                        >
                                            {f.charAt(0).toUpperCase() + f.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Trips List Section */}
                        <div className="p-6 relative z-10">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">All Trips</h2>
                            {filteredTrips.length === 0 ? (
                                <div className="text-center py-12">
                                    <MapPin size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">No trips found</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {searchQuery || filter !== 'all'
                                            ? 'Try adjusting your filters'
                                            : 'Your trip history will appear here'}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {filteredTrips.map((trip) => (
                                        <div
                                            key={trip.id}
                                            className="p-4 rounded border border-slate-100 dark:border-slate-800 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 transition-all cursor-pointer backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50"
                                        >
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{trip.id}</p>
                                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${trip.status === 'completed'
                                                            ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                                                            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                                            }`}>
                                                            {trip.status}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar size={10} />
                                                            {new Date(trip.date).toLocaleDateString()}
                                                        </span>
                                                        <span>•</span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock size={10} />
                                                            {trip.time}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-lg font-bold text-emerald-800 dark:text-emerald-700">₹{trip.fare}</p>
                                                    {trip.rating && (
                                                        <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-500 text-xs mt-1">
                                                            <Star size={10} fill="currentColor" />
                                                            <span>{trip.rating}.0</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="space-y-0 mb-3">
                                                <div className="flex items-start gap-3">
                                                    <div className="flex flex-col items-center pt-0.5">
                                                        <MapPin size={16} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                                                        <div className="w-0.5 flex-1 bg-slate-300 dark:bg-slate-700 min-h-[24px]"></div>
                                                    </div>
                                                    <div className="flex-1 pb-2">
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Pickup</p>
                                                        <p className="text-sm text-slate-900 dark:text-white">{trip.pickup}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <MapPinned size={16} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                                                    <div className="flex-1">
                                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Drop-off</p>
                                                        <p className="text-sm text-slate-900 dark:text-white">{trip.dropoff}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-4 gap-3 mb-3 p-3 bg-slate-50 dark:bg-slate-800 rounded">
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Distance</p>
                                                    <p className="text-xs font-medium text-slate-900 dark:text-white">{trip.distance}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Duration</p>
                                                    <p className="text-xs font-medium text-slate-900 dark:text-white">{trip.duration}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Payment</p>
                                                    <p className="text-xs font-medium text-slate-900 dark:text-white">{trip.paymentMethod}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Passenger</p>
                                                    <p className="text-xs font-medium text-slate-900 dark:text-white truncate">{trip.passenger.name}</p>
                                                </div>
                                            </div>

                                            <div className="flex gap-2">
                                                {trip.status === 'completed' && (
                                                    <button
                                                        onClick={() => handleDownloadInvoice(trip.id)}
                                                        className="px-3 py-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1 transition-colors"
                                                    >
                                                        <Download size={12} />
                                                        Invoice
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleViewDetails(trip.id)}
                                                    className="px-3 py-1.5 rounded bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                                                >
                                                    <Eye size={12} />
                                                    Details
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

TripHistory.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
