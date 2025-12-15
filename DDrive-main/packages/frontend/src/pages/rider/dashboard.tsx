import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import BookingPanel from '@/components/rider/booking/BookingPanel';
import {
    MapPin, Search, Shield, Star, Clock, AlertCircle,
    Phone, Share2, Bell, ChevronRight, Home, Briefcase, Dumbbell, Calendar
} from 'lucide-react';

export default function RiderDashboard() {
    const router = useRouter();
    const { mode, destination } = router.query;
    const [searchQuery, setSearchQuery] = useState('');
    const [userName, setUserName] = useState('Rahul');
    const [showBooking, setShowBooking] = useState(false);
    const [isClient, setIsClient] = useState(false);

    const [tripStatus, setTripStatus] = useState<string>('idle');
    const [assignedDriver, setAssignedDriver] = useState<any>(null);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        if (mode === 'booking') {
            setShowBooking(true);
            if (destination && typeof destination === 'string') {
                setSearchQuery(destination);
            }
        }
    }, [mode, destination]);

    // Simulation Effect
    useEffect(() => {
        if (tripStatus === 'searching') {
            const timer = setTimeout(() => {
                setTripStatus('driver_found');
            }, 3000);
            return () => clearTimeout(timer);
        }
        if (tripStatus === 'arriving') {
            const timer = setTimeout(() => {
                setTripStatus('arrived');
            }, 5000); // Driver arrives in 5s
            return () => clearTimeout(timer);
        }
    }, [tripStatus]);

    const topPlaces = [
        {
            id: 1,
            name: 'Hitech City',
            rides: '2.5k',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
        },
        {
            id: 2,
            name: 'Jubilee Hills',
            rides: '1.8k',
            image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop'
        },
        {
            id: 3,
            name: 'Financial District',
            rides: '2.1k',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop'
        },
        {
            id: 4,
            name: 'Banjara Hills',
            rides: '1.5k',
            image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop'
        },
        {
            id: 5,
            name: 'Gachibowli',
            rides: '1.9k',
            image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=300&fit=crop'
        },
        {
            id: 6,
            name: 'KPHB',
            rides: '1.2k',
            image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop'
        }
    ];

    const savedPlaces = [
        { id: 1, label: 'Home', address: 'Flat 301, Sai Residency, Hitech City', icon: Home },
        { id: 2, label: 'Office', address: 'Tech Park, Block A, Financial District', icon: Briefcase },
        { id: 3, label: 'Gym', address: 'Fitness First, Jubilee Hills', icon: Dumbbell }
    ];

    const safetyTools = [
        { id: 1, title: 'Emergency SOS', description: 'Quick access to emergency services', icon: AlertCircle, color: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/40' },
        { id: 2, title: 'Share Trip', description: 'Share your ride with friends', icon: Share2, color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/40' },
        { id: 3, title: 'Safety Helpline', description: '24/7 support hotline', icon: Phone, color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/40' },
        { id: 4, title: 'Ride Check', description: 'Verify driver details', icon: Shield, color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-900/40' }
    ];

    const recentRides = [
        { id: 'TRP-001', from: 'Hitech City', to: 'Jubilee Hills', date: '2024-12-12', time: '14:30', fare: '₹285' },
        { id: 'TRP-002', from: 'Banjara Hills', to: 'KPHB Colony', date: '2024-12-11', time: '09:15', fare: '₹195' },
        { id: 'TRP-003', from: 'Gachibowli', to: 'Airport', date: '2024-12-10', time: '06:00', fare: '₹850' }
    ];

    const handleSearch = () => {
        setShowBooking(true);
    };

    const handleQuickBook = (place: any) => {
        setShowBooking(true);
    };

    const handleTopPlaceClick = (place: any) => {
        setShowBooking(true);
    };

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-6 border-b-4 border-[#152e6b] dark:border-slate-800">
                    <div className="max-w-6xl mx-auto">
                        <h1 className="text-2xl font-bold mb-1">Welcome back, {userName}!</h1>
                        <p className="text-blue-100 dark:text-slate-400 text-sm">Where would you like to go today?</p>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
                    {/* 1. Search Bar - Minimized height with rounded corners */}
                    <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-full p-2" onClick={handleSearch}>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-full cursor-pointer">
                                <Search size={20} className="text-slate-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    readOnly // Make it readonly to force modal usage, or keep editable if you want to pass query
                                    placeholder="Where to?"
                                    className="flex-1 bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-400 cursor-pointer"
                                />
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); handleSearch(); }}
                                className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-full transition-colors"
                            >
                                Search
                            </button>
                        </div>
                    </div>

                    {/* 2. Quick Access (Saved Places) */}
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Quick Access</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {savedPlaces.map((place) => {
                                const Icon = place.icon;
                                return (
                                    <button
                                        key={place.id}
                                        onClick={() => handleQuickBook(place)}
                                        className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-2xl p-4 text-left transition-all group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-xl shrink-0">
                                                <Icon size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-slate-900 dark:text-white mb-1">{place.label}</p>
                                                <p className="text-xs text-slate-600 dark:text-slate-400">{place.address}</p>
                                            </div>
                                            <ChevronRight size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-[#1A3A86] dark:group-hover:text-blue-400 transition-colors" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* 3. Top Places in Your Area - With Real Images */}
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Top Places in Your Area</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                            {topPlaces.map((place) => (
                                <button
                                    key={place.id}
                                    onClick={() => handleTopPlaceClick(place)}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-2xl overflow-hidden transition-all group"
                                >
                                    <div className="relative h-24 w-full overflow-hidden">
                                        <img
                                            src={place.image}
                                            alt={place.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute bottom-2 left-2 right-2">
                                            <p className="text-sm font-bold text-white mb-0.5">{place.name}</p>
                                            <p className="text-xs text-white/80">{place.rides} rides</p>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 4. Recent Rides */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Rides</h2>
                            <button
                                onClick={() => router.push('/rider/history')}
                                className="text-sm text-[#1A3A86] dark:text-blue-400 hover:underline flex items-center gap-1"
                            >
                                View All
                                <ChevronRight size={14} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {recentRides.map((ride) => (
                                <div
                                    key={ride.id}
                                    className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-2xl p-4 transition-all cursor-pointer"
                                    onClick={() => router.push(`/rider/history?trip=${ride.id}`)}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-3 flex-1">
                                            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-xl shrink-0">
                                                <MapPin size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                                                    {ride.from} → {ride.to}
                                                </p>
                                                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar size={12} />
                                                        {new Date(ride.date).toLocaleDateString()}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock size={12} />
                                                        {ride.time}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-slate-900 dark:text-white">{ride.fare}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 5. Safety Toolkit */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Shield size={24} className="text-[#1A3A86] dark:text-blue-400" />
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Safety Toolkit</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {safetyTools.map((tool) => {
                                const Icon = tool.icon;
                                return (
                                    <button
                                        key={tool.id}
                                        onClick={() => router.push('/rider/safety')}
                                        className={`bg-white dark:bg-slate-950 border-2 ${tool.color} rounded-2xl p-4 hover:shadow-lg transition-all text-left`}
                                    >
                                        <Icon size={24} className="text-[#1A3A86] dark:text-blue-400 mb-3" />
                                        <p className="text-sm font-bold text-slate-900 dark:text-white mb-1">{tool.title}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">{tool.description}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Panel Modal - SPLIT SCREEN */}
            {isClient && showBooking && (
                <div className="fixed inset-0 z-50 bg-white dark:bg-slate-950 flex animate-in fade-in duration-200">

                    {/* LEFT SIDE: Booking Flow (400px - 450px or 35%) */}
                    <div className="w-full md:w-[450px] lg:w-[35%] h-full border-r border-slate-200 dark:border-slate-800 shadow-2xl relative z-10 flex flex-col bg-white dark:bg-slate-950">
                        <BookingPanel
                            tripStatus={tripStatus}
                            assignedDriver={assignedDriver}
                            currentLocation={{ lat: 17.4435, lng: 78.3772 }}
                            onLocationSelect={(pickup, dropoff) => {
                                console.log('Locations selected:', pickup, dropoff);
                            }}
                            onDriverSelect={(driver) => {
                                console.log('Driver selected:', driver);
                                setAssignedDriver(driver);
                            }}
                            onConfirmBooking={() => {
                                console.log('Booking confirmed');
                                setTripStatus('searching');
                            }}
                            onDriverConfirmed={() => {
                                setTripStatus('arriving');
                            }}
                            onRideStart={() => {
                                setTripStatus('in_progress');
                            }}
                            onEndRide={() => {
                                setTripStatus('completed');
                            }}
                            onCancelTrip={() => {
                                setTripStatus('idle');
                                setAssignedDriver(null);
                            }}
                            onReset={() => {
                                setTripStatus('idle');
                                setAssignedDriver(null);
                            }}
                            onClose={() => {
                                setShowBooking(false);
                                setTripStatus('idle');
                                router.push('/rider/dashboard', undefined, { shallow: true });
                            }}
                        />
                    </div>

                    {/* RIGHT SIDE: Map (Remaining width) */}
                    <div className="hidden md:block flex-1 h-full bg-slate-100 dark:bg-slate-900 relative">
                        {/* Static Google Map Iframe - Hyderabad */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15224.999272541426!2d78.37570835!3d17.44775315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93dc8c5d69df%3A0x19688eb5c550c00b!2sHITEC%20City%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1709623842142!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Map"
                            className="w-full h-full object-cover"
                        ></iframe>

                        {/* Overlay elements if needed (e.g. back button on mobile but this is desktop view) */}
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
