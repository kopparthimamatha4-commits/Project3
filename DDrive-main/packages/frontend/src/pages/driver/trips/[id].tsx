import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    ArrowLeft, MapPin, Calendar, Clock, DollarSign, Star, User, Phone,
    Navigation, CreditCard, Download, Map, Info, MapPinned
} from 'lucide-react';

interface TripDetail {
    id: string;
    date: string;
    time: string;
    pickup: {
        address: string;
        coordinates: { lat: number; lng: number };
    };
    dropoff: {
        address: string;
        coordinates: { lat: number; lng: number };
    };
    distance: string;
    duration: string;
    fare: number;
    breakdown: {
        baseFare: number;
        distanceCharge: number;
        timeCharge: number;
        serviceFee: number;
        total: number;
    };
    status: 'completed' | 'cancelled';
    rating?: number;
    feedback?: string;
    passenger: {
        name: string;
        phone: string;
        rating: number;
    };
    paymentMethod: string;
    vehicle: {
        type: string;
        number: string;
    };
}

export default function TripDetailPage() {
    const router = useRouter();
    const { id } = router.query;
    const [trip, setTrip] = useState<TripDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchTripDetail(id as string);
        }
    }, [id]);

    const fetchTripDetail = async (tripId: string) => {
        try {
            const response = await fetch(`http://127.0.0.1:4000/api/driver/trips/${tripId}`);
            const data = await response.json();

            if (data.success) {
                setTrip(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch trip detail:', error);
            // Use dummy data as fallback
            setTrip(getDummyTripDetail(tripId));
        } finally {
            setLoading(false);
        }
    };

    const getDummyTripDetail = (tripId: string): TripDetail => ({
        id: tripId,
        date: new Date().toISOString(),
        time: '09:30 AM',
        pickup: {
            address: 'Hitech City, Hyderabad, Telangana 500081',
            coordinates: { lat: 17.4485, lng: 78.3908 }
        },
        dropoff: {
            address: 'Jubilee Hills, Hyderabad, Telangana 500033',
            coordinates: { lat: 17.4239, lng: 78.4738 }
        },
        distance: '8.5 km',
        duration: '22 min',
        fare: 285,
        breakdown: {
            baseFare: 50,
            distanceCharge: 170,
            timeCharge: 44,
            serviceFee: 21,
            total: 285
        },
        status: 'completed',
        rating: 5,
        feedback: 'Excellent service! Very professional and courteous driver. The car was clean and the ride was smooth.',
        passenger: {
            name: 'Rajesh Kumar',
            phone: '+91 98765 43210',
            rating: 4.8
        },
        paymentMethod: 'Cash',
        vehicle: {
            type: 'Sedan',
            number: 'TS 09 AB 1234'
        }
    });

    const handleDownloadInvoice = () => {
        alert(`Downloading invoice for trip ${id}`);
    };

    if (loading) {
        return (
            <DriverLayout>
                <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-12 h-12 border-3 border-emerald-200 dark:border-emerald-700 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">Loading trip details...</p>
                    </div>
                </div>
            </DriverLayout>
        );
    }

    if (!trip) {
        return (
            <DriverLayout>
                <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                        <Info size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Trip not found</h3>
                        <button
                            onClick={() => router.push('/driver/trips')}
                            className="px-4 py-2 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold text-sm transition-colors"
                        >
                            Back to Trip History
                        </button>
                    </div>
                </div>
            </DriverLayout>
        );
    }

    return (
        <DriverLayout>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => router.push('/driver/trips')}
                            className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                        >
                            <ArrowLeft size={20} />
                            <span className="text-sm font-semibold">Back to Trip History</span>
                        </button>
                        <button
                            onClick={handleDownloadInvoice}
                            className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                            <Download size={14} />
                            Download Invoice
                        </button>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto p-5">
                    {/* Main Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                        {/* Trip Header */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Trip {trip.id}</h1>
                                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Calendar size={12} />
                                            {new Date(trip.date).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric'
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={12} />
                                            {trip.time}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">₹{trip.fare}</p>
                                    <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mt-2 ${trip.status === 'completed'
                                        ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                        }`}>
                                        {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                                    </span>
                                </div>
                            </div>

                            {/* Route */}
                            <div className="space-y-0">
                                <div className="flex items-start gap-4">
                                    <div className="flex flex-col items-center pt-0.5">
                                        <MapPin size={18} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                                        <div className="w-0.5 flex-1 bg-slate-300 dark:bg-slate-700 min-h-[32px]"></div>
                                    </div>
                                    <div className="flex-1 pb-3">
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Pickup Location</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{trip.pickup.address}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <MapPinned size={18} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Drop-off Location</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{trip.dropoff.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Trip Stats */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Distance</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{trip.distance}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Duration</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{trip.duration}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Payment</p>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">{trip.paymentMethod}</p>
                                </div>
                            </div>
                        </div>

                        {/* Fare Breakdown */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Fare Breakdown</h2>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-400">Base Fare</span>
                                    <span className="font-semibold text-slate-900 dark:text-white">₹{trip.breakdown.baseFare}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-400">Distance Charge ({trip.distance})</span>
                                    <span className="font-semibold text-slate-900 dark:text-white">₹{trip.breakdown.distanceCharge}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-400">Time Charge ({trip.duration})</span>
                                    <span className="font-semibold text-slate-900 dark:text-white">₹{trip.breakdown.timeCharge}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-400">Service Fee</span>
                                    <span className="font-semibold text-slate-900 dark:text-white">₹{trip.breakdown.serviceFee}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-200 dark:border-slate-700">
                                    <span className="font-semibold text-slate-900 dark:text-white">Total Fare</span>
                                    <span className="font-bold text-lg text-emerald-700 dark:text-emerald-400">₹{trip.breakdown.total}</span>
                                </div>
                            </div>
                        </div>

                        {/* Passenger Info */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Passenger Information</h2>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                                    <User size={24} className="text-slate-600 dark:text-slate-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{trip.passenger.name}</p>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                            <Phone size={10} />
                                            {trip.passenger.phone}
                                        </span>
                                        <span className="text-xs text-yellow-600 dark:text-yellow-400 flex items-center gap-1">
                                            <Star size={10} fill="currentColor" />
                                            {trip.passenger.rating}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Rating & Feedback */}
                        {trip.status === 'completed' && trip.rating && (
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Rating & Feedback</h2>
                                <div className="flex items-center gap-2 mb-3">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={20}
                                            className={star <= trip.rating! ? 'text-yellow-500 fill-yellow-500' : 'text-slate-300 dark:text-slate-600'}
                                        />
                                    ))}
                                    <span className="text-sm font-semibold text-slate-900 dark:text-white ml-2">{trip.rating}.0</span>
                                </div>
                                {trip.feedback && (
                                    <p className="text-sm text-slate-600 dark:text-slate-400 italic">"{trip.feedback}"</p>
                                )}
                            </div>
                        )}

                        {/* Vehicle Info */}
                        <div className="p-6">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Vehicle Information</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Vehicle Type</p>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{trip.vehicle.type}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Vehicle Number</p>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{trip.vehicle.number}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DriverLayout>
    );
}
