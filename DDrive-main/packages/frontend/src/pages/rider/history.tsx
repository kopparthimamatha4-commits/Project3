import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Car, MapPin, Clock, DollarSign, Download, Search, Filter, X, ChevronRight, Star, Phone, MessageSquare, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { api } from '../../services/api';

interface Trip {
    id: string;
    userId: string;
    status: 'completed' | 'cancelled';
    vehicleType: string;
    driverName: string;
    driverPhone: string;
    driverRating: number;
    driverPhoto: string;
    pickupLocation: string;
    pickupAddress: string;
    pickupLat: number;
    pickupLng: number;
    dropLocation: string;
    dropAddress: string;
    dropLat: number;
    dropLng: number;
    distance: number;
    duration: number;
    fare: number;
    paymentMethod: string;
    bookingTime: string;
    startTime?: string;
    endTime?: string;
    cancellationTime?: string;
    cancellationReason?: string;
    cancellationFee?: number;
    rating?: number;
    review?: string | null;
}

export default function MyBookings() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'cancelled'>('all');
    const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
    const [showTripModal, setShowTripModal] = useState(false);

    useEffect(() => {
        fetchTrips();
    }, []);

    const fetchTrips = async () => {
        try {
            setLoading(true);
            const response = await api.get('/trips/history');
            setTrips(response);
        } catch (error) {
            console.error('Failed to fetch trips:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredTrips = trips.filter(trip => {
        const matchesSearch =
            (trip.pickupLocation?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (trip.dropLocation?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (trip.id?.toLowerCase() || '').includes(searchQuery.toLowerCase());

        const matchesFilter = filterStatus === 'all' || trip.status === filterStatus;

        return matchesSearch && matchesFilter;
    });

    const handleExport = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'}/trips/1/export?format=csv`);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'd-drive-trips.csv';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Export failed:', error);
            alert('Failed to export trips');
        }
    };

    const handleDownloadInvoice = async (tripId: string) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'}/trips/${tripId}/invoice`);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `invoice-${tripId}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Invoice download failed:', error);
            alert('Failed to download invoice');
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle size={16} className="text-green-600 dark:text-green-400" />;
            case 'cancelled':
                return <XCircle size={16} className="text-red-600 dark:text-red-400" />;
            default:
                return <AlertCircle size={16} className="text-yellow-600 dark:text-yellow-400" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/40';
            case 'cancelled':
                return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/40';
            default:
                return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900/40';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-[#1A3A86] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Loading your trips...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-8 border-b-4 border-[#152e6b] dark:border-slate-800">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h1 className="text-3xl font-bold mb-1">My Bookings</h1>
                                <p className="text-blue-100 dark:text-slate-400 text-sm">View and manage your trip history</p>
                            </div>
                            <button
                                onClick={handleExport}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white font-medium rounded-none transition-all flex items-center gap-2 text-sm"
                            >
                                <Download size={16} />
                                Export
                            </button>
                        </div>

                        {/* Search and Filter */}
                        <div className="flex gap-3">
                            <div className="flex-1 relative">
                                <input
                                    type="text"
                                    placeholder="Search by location or trip ID..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full px-4 py-2 pl-10 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-transparent focus:border-white dark:focus:border-slate-600 rounded-none outline-none text-sm"
                                />
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setFilterStatus('all')}
                                    className={`px-4 py-2 font-medium rounded-none transition-all text-sm border-2 ${filterStatus === 'all'
                                        ? 'bg-white text-[#1A3A86] border-white'
                                        : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                                        }`}
                                >
                                    All
                                </button>
                                <button
                                    onClick={() => setFilterStatus('completed')}
                                    className={`px-4 py-2 font-medium rounded-none transition-all text-sm border-2 ${filterStatus === 'completed'
                                        ? 'bg-white text-[#1A3A86] border-white'
                                        : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                                        }`}
                                >
                                    Completed
                                </button>
                                <button
                                    onClick={() => setFilterStatus('cancelled')}
                                    className={`px-4 py-2 font-medium rounded-none transition-all text-sm border-2 ${filterStatus === 'cancelled'
                                        ? 'bg-white text-[#1A3A86] border-white'
                                        : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                                        }`}
                                >
                                    Cancelled
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-6 py-6">
                    {/* Trip Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Total Trips</p>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">{trips.length}</p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Total Spent</p>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                ₹{trips.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.fare, 0).toFixed(0)}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-4 rounded-none">
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Total Distance</p>
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">
                                {trips.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.distance, 0).toFixed(1)} km
                            </p>
                        </div>
                    </div>

                    {/* Trip List */}
                    {filteredTrips.length === 0 ? (
                        <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-12 text-center">
                            <Car size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No trips found</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {searchQuery ? 'Try adjusting your search' : 'Start booking rides to see your history here'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredTrips.map((trip) => (
                                <div
                                    key={trip.id}
                                    onClick={() => {
                                        setSelectedTrip(trip);
                                        setShowTripModal(true);
                                    }}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 cursor-pointer transition-all group"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        {/* Left Section */}
                                        <div className="flex items-start gap-4 flex-1">
                                            {/* Status Icon */}
                                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0">
                                                <Car size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                            </div>

                                            {/* Trip Details */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="text-xs font-bold text-slate-400 dark:text-slate-600">{trip.id}</span>
                                                    <span className={`px-2 py-0.5 border-2 rounded-none text-xs font-medium flex items-center gap-1 ${getStatusColor(trip.status)}`}>
                                                        {getStatusIcon(trip.status)}
                                                        {trip.status.toUpperCase()}
                                                    </span>
                                                </div>

                                                {/* Route */}
                                                <div className="space-y-1 mb-2">
                                                    <div className="flex items-start gap-2">
                                                        <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 shrink-0"></div>
                                                        <p className="text-sm font-medium text-slate-900 dark:text-white">{trip.pickupLocation}</p>
                                                    </div>
                                                    <div className="flex items-start gap-2">
                                                        <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 shrink-0"></div>
                                                        <p className="text-sm font-medium text-slate-900 dark:text-white">{trip.dropLocation}</p>
                                                    </div>
                                                </div>

                                                {/* Meta Info */}
                                                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                                                    <span className="flex items-center gap-1">
                                                        <Clock size={12} />
                                                        {formatDate(trip.bookingTime)} • {formatTime(trip.bookingTime)}
                                                    </span>
                                                    <span>{trip.vehicleType}</span>
                                                    {trip.status === 'completed' && trip.distance && (
                                                        <span>{trip.distance} km</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Section */}
                                        <div className="flex items-center gap-4">
                                            {trip.status === 'completed' && (
                                                <div className="text-right">
                                                    <p className="text-xl font-bold text-slate-900 dark:text-white">₹{trip.fare}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{trip.paymentMethod}</p>
                                                </div>
                                            )}
                                            <ChevronRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 transition-colors" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Trip Detail Modal */}
                {showTripModal && selectedTrip && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl max-h-[90vh] flex flex-col">
                            {/* Header */}
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Trip Details</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{selectedTrip.id}</p>
                                </div>
                                <button
                                    onClick={() => setShowTripModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {/* Status Badge */}
                                <div className={`inline-flex items-center gap-2 px-4 py-2 border-2 rounded-none text-sm font-medium ${getStatusColor(selectedTrip.status)}`}>
                                    {getStatusIcon(selectedTrip.status)}
                                    {selectedTrip.status.toUpperCase()}
                                </div>

                                {/* Route */}
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Route</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 flex items-center justify-center rounded-none shrink-0">
                                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedTrip.pickupLocation}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedTrip.pickupAddress}</p>
                                            </div>
                                        </div>
                                        <div className="ml-4 h-6 w-0.5 bg-slate-200 dark:bg-slate-700"></div>
                                        <div className="flex items-start gap-3">
                                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 flex items-center justify-center rounded-none shrink-0">
                                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-900 dark:text-white">{selectedTrip.dropLocation}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedTrip.dropAddress}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Driver Info */}
                                {selectedTrip.status === 'completed' && (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Driver</h4>
                                        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none">
                                            <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-lg font-bold text-slate-600 dark:text-slate-400">
                                                {selectedTrip.driverName.charAt(0)}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-slate-900 dark:text-white text-sm">{selectedTrip.driverName}</p>
                                                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                                                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                                    {selectedTrip.driverRating}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="w-8 h-8 bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 hover:border-[#1A3A86] dark:hover:border-blue-600 flex items-center justify-center rounded-none transition-colors">
                                                    <Phone size={16} className="text-slate-600 dark:text-slate-400" />
                                                </button>
                                                <button className="w-8 h-8 bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 hover:border-[#1A3A86] dark:hover:border-blue-600 flex items-center justify-center rounded-none transition-colors">
                                                    <MessageSquare size={16} className="text-slate-600 dark:text-slate-400" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Trip Info */}
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Trip Information</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Vehicle Type</p>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTrip.vehicleType}</p>
                                        </div>
                                        {selectedTrip.status === 'completed' && (
                                            <>
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Distance</p>
                                                    <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTrip.distance} km</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Duration</p>
                                                    <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTrip.duration} mins</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Payment Method</p>
                                                    <p className="text-sm font-medium text-slate-900 dark:text-white">{selectedTrip.paymentMethod}</p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Fare Breakdown */}
                                {selectedTrip.status === 'completed' && (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Fare Breakdown</h4>
                                        <div className="bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none p-4 space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-slate-600 dark:text-slate-400">Base Fare</span>
                                                <span className="font-medium text-slate-900 dark:text-white">₹{(selectedTrip.fare * 0.7).toFixed(0)}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-slate-600 dark:text-slate-400">Distance Charge</span>
                                                <span className="font-medium text-slate-900 dark:text-white">₹{(selectedTrip.fare * 0.2).toFixed(0)}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-slate-600 dark:text-slate-400">Taxes & Fees</span>
                                                <span className="font-medium text-slate-900 dark:text-white">₹{(selectedTrip.fare * 0.1).toFixed(0)}</span>
                                            </div>
                                            <div className="h-px bg-slate-300 dark:bg-slate-600 my-2"></div>
                                            <div className="flex justify-between text-base">
                                                <span className="font-bold text-slate-900 dark:text-white">Total</span>
                                                <span className="font-bold text-slate-900 dark:text-white">₹{selectedTrip.fare}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Cancellation Info */}
                                {selectedTrip.status === 'cancelled' && (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Cancellation Details</h4>
                                        <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-900/40 rounded-none p-4">
                                            <p className="text-sm text-red-900 dark:text-red-300 mb-2">
                                                <span className="font-medium">Reason:</span> {selectedTrip.cancellationReason || 'Not specified'}
                                            </p>
                                            {selectedTrip.cancellationFee && selectedTrip.cancellationFee > 0 && (
                                                <p className="text-sm text-red-900 dark:text-red-300">
                                                    <span className="font-medium">Cancellation Fee:</span> ₹{selectedTrip.cancellationFee}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Rating */}
                                {selectedTrip.status === 'completed' && selectedTrip.rating && (
                                    <div>
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Your Rating</h4>
                                        <div className="flex items-center gap-2 mb-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={20}
                                                    className={star <= (selectedTrip.rating || 0) ? 'text-yellow-500 fill-yellow-500' : 'text-slate-300 dark:text-slate-600'}
                                                />
                                            ))}
                                        </div>
                                        {selectedTrip.review && (
                                            <p className="text-sm text-slate-600 dark:text-slate-400 italic">"{selectedTrip.review}"</p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            {selectedTrip.status === 'completed' && (
                                <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                    <button
                                        onClick={() => setShowTripModal(false)}
                                        className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        Close
                                    </button>
                                    <button
                                        onClick={() => handleDownloadInvoice(selectedTrip.id)}
                                        className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium rounded-none transition-colors flex items-center gap-2"
                                    >
                                        <Download size={16} />
                                        Download Invoice
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
