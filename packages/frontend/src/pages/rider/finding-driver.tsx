import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { ArrowLeft, MapPin, Navigation, Loader2, X } from 'lucide-react';
import { useRouter } from 'next/router';

export default function FindingDriver() {
    const router = useRouter();
    const { pickup, dropoff, rideType, payment, fare } = router.query;

    const [driversFound, setDriversFound] = useState(0);
    const [searchTime, setSearchTime] = useState(0);
    const [searching, setSearching] = useState(true);

    // Simulate driver search
    useEffect(() => {
        const timer = setInterval(() => {
            setSearchTime(prev => prev + 1);
        }, 1000);

        // Simulate finding drivers
        const driverSearch = setTimeout(() => {
            setDriversFound(3);
        }, 2000);

        // Simulate driver match
        const driverMatch = setTimeout(() => {
            setSearching(false);
            router.push('/rider/driver-found');
        }, 4000);

        return () => {
            clearInterval(timer);
            clearTimeout(driverSearch);
            clearTimeout(driverMatch);
        };
    }, [router]);

    const handleCancel = () => {
        router.back();
    };

    return (
        <RiderLayout>
            <div className="h-full overflow-hidden bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-3">
                    <button
                        onClick={handleCancel}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400" />
                    </button>
                    <div className="flex-1">
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Finding Drivers</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            Searching for nearby drivers...
                        </p>
                    </div>
                </div>

                <div className="h-[calc(100%-80px)] p-5">
                    {/* 2-Column Card Layout */}
                    <div className="h-full bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                        <div className="h-full grid grid-cols-1 lg:grid-cols-2">

                            {/* LEFT COLUMN - Loading & Info */}
                            <div className="p-6 flex flex-col border-r border-slate-200 dark:border-slate-800">
                                {/* Searching Animation */}
                                <div className="flex-1 flex flex-col items-center justify-center">
                                    <div className="relative mb-6">
                                        <div className="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                            <Loader2 size={40} className="text-blue-600 dark:text-blue-400 animate-spin" />
                                        </div>
                                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-500 flex items-center justify-center">
                                            <span className="text-white text-xs font-bold">{driversFound}</span>
                                        </div>
                                    </div>

                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        {searching ? 'Searching for drivers...' : 'Driver found!'}
                                    </h2>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 text-center mb-6">
                                        {searching
                                            ? 'Looking for the best drivers near you'
                                            : 'Connecting you with your driver'
                                        }
                                    </p>

                                    {/* Search Stats */}
                                    <div className="w-full max-w-sm space-y-3">
                                        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs text-slate-600 dark:text-slate-400">Drivers Found</span>
                                                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{driversFound} nearby</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-500"
                                                    style={{ width: `${Math.min(driversFound * 33, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-600 dark:text-slate-400">Estimated Wait</span>
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">2-3 minutes</span>
                                            </div>
                                        </div>

                                        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-600 dark:text-slate-400">Search Time</span>
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">{searchTime}s</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Trip Details */}
                                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                                    <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">Trip Details</h3>
                                    <div className="space-y-2">
                                        <div className="flex items-start gap-2">
                                            <Navigation size={14} className="text-blue-600 dark:text-blue-400 mt-0.5" />
                                            <div className="flex-1">
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Pickup</p>
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">Current Location</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <MapPin size={14} className="text-red-600 dark:text-red-400 mt-0.5" />
                                            <div className="flex-1">
                                                <p className="text-xs text-slate-500 dark:text-slate-400">Drop-off</p>
                                                <p className="text-sm font-medium text-slate-900 dark:text-white">Destination</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                                            <span className="text-xs text-slate-600 dark:text-slate-400">Estimated Fare</span>
                                            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">₹{fare || '245'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Cancel Button */}
                                <button
                                    onClick={handleCancel}
                                    className="mt-4 w-full py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                                >
                                    <X size={16} />
                                    Cancel Search
                                </button>
                            </div>

                            {/* RIGHT COLUMN - Map View */}
                            <div className="relative bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                {/* Map Placeholder */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
                                    {/* Grid Pattern */}
                                    <div className="absolute inset-0 opacity-10">
                                        <div className="h-full w-full" style={{
                                            backgroundImage: 'linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)',
                                            backgroundSize: '20px 20px'
                                        }}></div>
                                    </div>

                                    {/* Your Location Marker */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                        <div className="relative">
                                            <div className="w-12 h-12 rounded-full bg-blue-600 dark:bg-blue-500 flex items-center justify-center shadow-lg animate-pulse">
                                                <Navigation size={24} className="text-white" />
                                            </div>
                                            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 px-2 py-1 rounded shadow">
                                                    Your Location
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Nearby Driver Markers */}
                                    {driversFound > 0 && (
                                        <>
                                            <div className="absolute top-1/3 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                                                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center shadow-lg">
                                                    <span className="text-white text-lg">🚗</span>
                                                </div>
                                            </div>
                                            <div className="absolute top-2/3 right-1/3 transform translate-x-1/2 -translate-y-1/2">
                                                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center shadow-lg">
                                                    <span className="text-white text-lg">🚗</span>
                                                </div>
                                            </div>
                                            <div className="absolute bottom-1/4 left-2/3 transform -translate-x-1/2 translate-y-1/2">
                                                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center shadow-lg">
                                                    <span className="text-white text-lg">🚗</span>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Map Label */}
                                    <div className="absolute bottom-4 left-4 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
                                        <p className="text-xs font-semibold text-slate-900 dark:text-white">Live Map View</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Hyderabad</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
