import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    MapPin, Clock, Star, TrendingUp, Calendar, DollarSign, Award,
    ArrowRight, ChevronRight, Navigation, Search, Wallet, HelpCircle
} from 'lucide-react';
import Image from 'next/image';
import BookingPanel from '@/components/rider/booking/BookingPanel';

interface QuickStat {
    label: string;
    value: string;
    icon: any;
    color: string;
}

interface RecentRide {
    id: string;
    from: string;
    to: string;
    date: string;
    amount: string;
    status: 'completed' | 'cancelled';
}

interface TopPlace {
    id: string;
    name: string;
    image: string;
    rides: string;
}

export default function RiderDashboard() {
    const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

    const quickStats: QuickStat[] = [
        { label: 'Total Rides', value: '47', icon: Navigation, color: 'blue' },
        { label: 'This Month', value: '12', icon: Calendar, color: 'emerald' },
        { label: 'Total Spent', value: '₹4,250', icon: DollarSign, color: 'purple' },
        { label: 'Avg Rating', value: '4.8', icon: Star, color: 'yellow' }
    ];

    const recentRides: RecentRide[] = [
        {
            id: 'R-1234',
            from: 'Hitech City, Hyderabad',
            to: 'Jubilee Hills, Hyderabad',
            date: 'Today, 10:30 AM',
            amount: '₹245',
            status: 'completed'
        },
        {
            id: 'R-1233',
            from: 'Banjara Hills, Hyderabad',
            to: 'Gachibowli, Hyderabad',
            date: 'Yesterday, 6:45 PM',
            amount: '₹320',
            status: 'completed'
        },
        {
            id: 'R-1232',
            from: 'Madhapur, Hyderabad',
            to: 'Kukatpally, Hyderabad',
            date: 'Dec 17, 2:15 PM',
            amount: '₹180',
            status: 'completed'
        }
    ];

    const topPlaces: TopPlace[] = [
        { id: '1', name: 'Hitech City', image: '/rider-app-assets/Hitech-City.png', rides: '24 rides' },
        { id: '2', name: 'Charminar', image: '/rider-app-assets/Charminar.png', rides: '18 rides' },
        { id: '3', name: 'IKEA Store', image: '/rider-app-assets/IKEA-Store.png', rides: '15 rides' },
        { id: '4', name: 'RGIA Airport', image: '/rider-app-assets/RGIA-Hyderabad.png', rides: '12 rides' }
    ];

    const quickActions = [
        {
            label: 'Book a Ride',
            icon: '/rider-app-assets/Book-Driver.svg',
            href: '/rider/book'
        },
        {
            label: 'My Rides',
            icon: '/rider-app-assets/My-rides1.svg',
            href: '/rider/rides'
        },
        {
            label: 'Wallet',
            icon: '/rider-app-assets/Wallet.svg',
            href: '/rider/wallet'
        },
        {
            label: 'Help & Support',
            icon: '/rider-app-assets/Help-Support.svg',
            href: '/rider/help'
        }
    ];

    const getStatColor = (color: string) => {
        const colors: any = {
            blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
            emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
            purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
            yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
        };
        return colors[color as keyof typeof colors] || colors.blue;
    };

    const handlePlaceClick = (place: TopPlace) => {
        window.location.href = `/rider/book?destination=${place.id}`;
    };

    return (
        <RiderLayout>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Welcome back! Here's your ride summary
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Comprehensive Booking Panel */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Book a Ride</h2>
                            <BookingPanel />
                        </div>

                        {/* Quick Actions Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {quickActions.map((action) => (
                                    <button
                                        key={action.label}
                                        onClick={() => window.location.href = action.href}
                                        className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-center group"
                                    >
                                        <div className="w-full h-24 mb-3 relative group-hover:scale-105 transition-transform">
                                            <Image
                                                src={action.icon}
                                                alt={action.label}
                                                fill
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                                className="object-contain"
                                            />
                                        </div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{action.label}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Top Places Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Top Places</h2>
                                <button
                                    onClick={() => window.location.href = '/rider/places'}
                                    className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1"
                                >
                                    View All
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {topPlaces.map((place) => (
                                    <button
                                        key={place.id}
                                        onClick={() => handlePlaceClick(place)}
                                        className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all text-left group"
                                    >
                                        <div className="w-full h-32 mb-3 relative rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 group-hover:scale-105 transition-transform">
                                            <Image
                                                src={place.image}
                                                alt={place.name}
                                                fill
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                                className="object-cover"
                                            />
                                        </div>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{place.name}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{place.rides}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Stats Section - Minimal Design */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Stats</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {quickStats.map((stat) => {
                                    const Icon = stat.icon;
                                    return (
                                        <div
                                            key={stat.label}
                                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between"
                                        >
                                            <div>
                                                <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                                            </div>
                                            <Icon size={32} className={`${getStatColor(stat.color).replace('bg-', 'text-').replace('/20', '')}`} />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Recent Rides Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Rides</h2>
                                <button
                                    onClick={() => window.location.href = '/rider/rides'}
                                    className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1"
                                >
                                    View All
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                            <div className="space-y-3">
                                {recentRides.map((ride) => (
                                    <div
                                        key={ride.id}
                                        className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 transition-all cursor-pointer"
                                        onClick={() => window.location.href = `/rider/rides/${ride.id}`}
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                                        {ride.id}
                                                    </span>
                                                    <span className={`text-xs font-medium px-2 py-0.5 rounded ${ride.status === 'completed'
                                                        ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                        : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                                        }`}>
                                                        {ride.status === 'completed' ? 'Completed' : 'Cancelled'}
                                                    </span>
                                                </div>

                                                {/* Route */}
                                                <div className="flex items-start gap-3">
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
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                                {ride.to}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right ml-4">
                                                <p className="text-lg font-bold text-slate-900 dark:text-white">{ride.amount}</p>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{ride.date}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Activity Summary */}
                        <div className="p-6">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Activity Summary</h2>

                            {/* Period Selector */}
                            <div className="flex gap-2 mb-4">
                                {(['week', 'month', 'year'] as const).map((period) => (
                                    <button
                                        key={period}
                                        onClick={() => setSelectedPeriod(period)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${selectedPeriod === period
                                            ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        {period.charAt(0).toUpperCase() + period.slice(1)}
                                    </button>
                                ))}
                            </div>

                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Total Rides</p>
                                        <TrendingUp size={14} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">12</p>
                                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">+20% from last {selectedPeriod}</p>
                                </div>

                                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Amount Spent</p>
                                        <DollarSign size={14} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">₹1,450</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Average: ₹121 per ride</p>
                                </div>

                                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Distance</p>
                                        <Navigation size={14} className="text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">84 km</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Average: 7 km per ride</p>
                                </div>
                            </div>
                        </div>

                        {/* Book a Ride CTA */}
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                            <div className="text-center">
                                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Ready for your next ride?</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                    Book a ride and get to your destination safely
                                </p>
                                <button
                                    onClick={() => window.location.href = '/rider/book'}
                                    className="px-6 py-2.5 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors inline-flex items-center gap-2"
                                >
                                    <MapPin size={16} />
                                    Book a Ride
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
