import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { useRouter } from 'next/router';
import BookingPanel from '@/components/rider/booking/BookingPanel';
import { BookingOptions } from '@/components/rider/home/BookingOptions';
import { PromoCarousel } from '@/components/rider/home/PromoCarousel';
import { QuickActions } from '@/components/rider/home/QuickActions';
import { TopPlaces } from '@/components/rider/home/TopPlaces';
import { RecentRides } from '@/components/rider/home/RecentRides';
import { SafetySection } from '@/components/rider/home/SafetySection';
import { Search } from 'lucide-react';
import { ShineButton } from '@/components/ui/ShineButton';

// Dynamic Import for Map (No SSR)
const RiderMap = dynamic(() => import('@/components/rider/map/RiderMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 dark:border-white"></div></div>
});

import dynamic from 'next/dynamic';
import { api } from '@/services/api';

export default function RiderDashboard() {
    const router = useRouter();
    const { mode, destination } = router.query;
    const [searchQuery, setSearchQuery] = useState('');
    const [showBooking, setShowBooking] = useState(false);
    const [isClient, setIsClient] = useState(false);

    // Data State
    const [dashboardData, setDashboardData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const [tripStatus, setTripStatus] = useState<string>('idle');
    const [assignedDriver, setAssignedDriver] = useState<any>(null);
    const [selectedBookingType, setSelectedBookingType] = useState<any>('normal');
    const [selectedDropoff, setSelectedDropoff] = useState<any>(null);

    // Map State
    const [mapPickup, setMapPickup] = useState<any>(null);
    const [mapDropoff, setMapDropoff] = useState<any>(null);
    const [drivers, setDrivers] = useState<any[]>([]);

    useEffect(() => {
        setIsClient(true);
        fetchDashboardData();
        fetchNearbyDrivers();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const data = await api.get('/rider/dashboard');
            setDashboardData(data);
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchNearbyDrivers = async () => {
        try {
            // Mock location for now: lat=17.4435&lng=78.3772
            const data = await api.get('/rider/nearby-drivers?lat=17.4435&lng=78.3772');
            const driverList = data.drivers || [];
            // Map backend drivers to map format
            if (Array.isArray(driverList)) {
                const mapDrivers = driverList.map((d: any) => ({
                    id: d.id,
                    lat: d.lat || d.currentLocation?.lat || 17.44,
                    lng: d.lng || d.currentLocation?.lng || 78.37,
                    type: d.type || d.vehicleType
                }));
                setDrivers(mapDrivers);
            }
        } catch (error) {
            console.error("Failed to fetch drivers", error);
        }
    };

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
                // Now handled by socket, but keeping fallback is okay
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [tripStatus]);

    const handleSearch = () => setShowBooking(true);

    const handleQuickBook = (place: any) => {
        setSelectedDropoff({
            name: place.label || place.name,
            address: place.address,
            lat: place.lat,
            lng: place.lng
        });
        setMapDropoff({ lat: place.lat, lng: place.lng }); // Update map view
        setShowBooking(true);
    };

    if (loading) {
        return (
            <RiderLayout>
                <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-slate-200 border-t-[#1A3A86] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-slate-500 font-bold">Loading Dashboard...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    const { greeting, savedPlaces, recentRides, promotions } = dashboardData || {};

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-8 border-b-4 border-[#152e6b] dark:border-slate-800 relative overflow-hidden">
                    <div className="max-w-6xl mx-auto relative z-10">
                        <h1 className="text-3xl font-black mb-2 tracking-tight">{greeting}!</h1>
                        <p className="text-blue-100 dark:text-slate-400 text-sm font-medium">Ready for your next journey?</p>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                </div>

                <div className="max-w-6xl mx-auto px-6 py-6 space-y-8">
                    {/* 1. Search Bar */}
                    <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-full p-2 shadow-lg -mt-10 relative z-20" onClick={handleSearch}>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 flex items-center gap-3 px-6 py-3 bg-slate-50 dark:bg-slate-800 rounded-full cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                                <Search size={22} className="text-slate-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    readOnly
                                    placeholder="Where are you going?"
                                    className="flex-1 bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-400 cursor-pointer font-medium text-lg"
                                />
                            </div>
                            <ShineButton
                                text="SEARCH"
                                onClick={(e: any) => { e.stopPropagation(); handleSearch(); }}
                                className="h-12 px-8 rounded-full font-bold tracking-widest text-sm"
                            />
                        </div>
                    </div>

                    {/* 2. Promotions Banner */}
                    <PromoCarousel promotions={promotions} />

                    {/* 3. Quick Access (Saved Places) */}
                    <QuickActions
                        savedPlaces={savedPlaces}
                        onQuickBook={handleQuickBook}
                    />

                    {/* Booking Options Bar */}
                    <div className="py-2">
                        <BookingOptions onSelect={(opt) => {
                            setSelectedBookingType(opt);
                            setShowBooking(true);
                        }} />
                    </div>

                    {/* 4. Top Places */}
                    <TopPlaces onPlaceSelect={handleQuickBook} />

                    {/* 5. Recent Rides */}
                    <RecentRides recentRides={recentRides} />

                    {/* 6. Safety Toolkit */}
                    <SafetySection />
                </div>
            </div>

            {/* Booking Panel Modal */}
            {isClient && showBooking && (
                <div className="fixed inset-0 z-50 bg-white dark:bg-slate-950 flex animate-in fade-in duration-200">
                    <div className="w-full md:w-[450px] lg:w-[35%] h-full border-r border-slate-200 dark:border-slate-800 shadow-2xl relative z-10 flex flex-col bg-white dark:bg-slate-950">
                        <BookingPanel
                            tripStatus={tripStatus}
                            assignedDriver={assignedDriver}
                            currentLocation={{ lat: 17.4435, lng: 78.3772 }}
                            initialRideType={selectedBookingType}
                            initialDropoff={selectedDropoff}
                            onLocationSelect={(pickup, dropoff) => {
                                console.log('Locations selected:', pickup, dropoff);
                                setMapPickup(pickup);
                                setMapDropoff(dropoff);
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
                                setMapDropoff(null); // Clear map route
                            }}
                            onReset={() => {
                                setTripStatus('idle');
                                setAssignedDriver(null);
                                setMapDropoff(null);
                            }}
                            onClose={() => {
                                setShowBooking(false);
                                setTripStatus('idle');
                                router.push('/rider/dashboard', undefined, { shallow: true });
                            }}
                        />
                    </div>
                    <div className="hidden md:block flex-1 h-full bg-slate-100 dark:bg-slate-900 relative">
                        <RiderMap
                            pickup={mapPickup || { lat: 17.4435, lng: 78.3772 }}
                            dropoff={mapDropoff}
                            drivers={drivers}
                            currentLocation={{ lat: 17.4435, lng: 78.3772 }}
                        />
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
