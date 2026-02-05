<<<<<<< HEAD
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { ChevronRight, Phone, X, MapPin, Loader2, Info, Search, RotateCw, Power } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { MapContainer } from '@/components/map/MapContainer';
import { IncomingRequestPanel } from '@/components/driver/booking/IncomingRequestPanel';
import { DriverTripControls } from '@/components/driver/booking/DriverTripControls';
import { RideCompletionSummary } from '@/components/driver/booking/RideCompletionSummary';
import { DriverOverviewSection } from '@/components/driver/dashboard/DriverOverviewSection';
import WiFiLoader from '@/components/common/WiFiLoader';
import { LocationPermission } from '@/components/shared/LocationPermission';
import { io } from 'socket.io-client';
import { api } from '@/services/api';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import { useAuth } from '@/context/AuthContext';

// --- Types ---
type DriverStatus = 'offline' | 'online' | 'searching' | 'request' | 'pickup_nav' | 'arrived_pickup' | 'otp_verification' | 'in_progress' | 'completed';

// --- Dummy Data ---


const DUMMY_DRIVER_LOC = { lat: 17.4400, lng: 78.3800, name: "Madhapur, Hyderabad" }; // Nearby

export default function DriverDashboard() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isResizingRef = useRef(false);
    const router = useRouter();
    const [leftPanelWidth, setLeftPanelWidth] = useState(35); // Initial %

    // --- State ---
    // --- State ---
    const [status, setStatus] = useState<DriverStatus>('offline');
    const [ride, setRide] = useState<any>(null);
    const [isQueueModeOn, setIsQueueModeOn] = useState(false);

    // Location Hook
    const { location: realLocation, isEnabled: isLocationEnabled, toggleLocation: toggleLocationTracking, loading: locLoading } = useCurrentLocation();
    const { user, loading: authLoading } = useAuth();

    // Socket & Data
    const [socket, setSocket] = useState<any>(null);
    const [currentDriver, setCurrentDriver] = useState<any>(null);
    const [profileLoading, setProfileLoading] = useState(true);

    // Role-based access protection
    useEffect(() => {
        if (!authLoading && user) {
            // If user is not a driver, redirect to their correct dashboard
            if (user.role !== 'driver') {
                console.warn(`User role ${user.role} attempted to access driver dashboard. Redirecting...`);
                router.push(user.role === 'rider' ? '/rider/dashboard' : '/');
            }
        }
    }, [user, authLoading, router]);

    // Fetch Driver Profile & Status
    useEffect(() => {
        if (!user) return; // Wait for user to be loaded
        if (user.role !== 'driver') return; // Don't fetch if not a driver

        const fetchInitData = async () => {
            try {
                // Fetch Profile
                // Use plural 'drivers' to hit the MongoDB controller
                const profileRes = await api.get('/drivers/profile');
                if (profileRes.success) {
                    setCurrentDriver(profileRes.data);
                }

                // Fetch Status
                // Fetch Status
                const statusRes = await api.get('/drivers/status');
                if (statusRes.success) {
                    const isOnline = statusRes.data.isOnline;
                    if (isOnline) setStatus('online');
                    else setStatus('offline');
                }
            } catch (error) {
                console.error("Failed to fetch driver data", error);
            } finally {
                setProfileLoading(false);
            }
        };

        fetchInitData();
    }, [user]);

    // Safety timeout
    useEffect(() => {
        const timer = setTimeout(() => {
            if (profileLoading) {
                setProfileLoading(false);
            }
        }, 3000);
        return () => clearTimeout(timer);
    }, [profileLoading]);

    const isLoading = authLoading || profileLoading;

    // Socket Connection
    useEffect(() => {
        if (!user) return;

        const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://127.0.0.1:4000');
        setSocket(newSocket);

        // Authenticate socket if needed
        newSocket.emit('join-driver-room', user.id);

        newSocket.on('new-trip-available', (trip: any) => {
            if (status !== 'online') return;

            const formattedRide = {
                rideId: trip.id,
                passenger: {
                    name: "Rahul",
                    rating: 4.8,
                    image: "/rider-app-assets/user-avatar.png",
                    isVerified: true
                },
                pickup: { address: trip.pickup.address, distance: "0.8 km" },
                dropoff: { address: trip.dropoff.address },
                fare: trip.fare,
                distance: `${trip.distanceKm || trip.distance} km`,
                duration: `${trip.estimatedArrivalMins || trip.duration} mins`,
                otp: trip.otp,
                type: 'Rapid',
                vehicleType: 'Auto',
                transmission: 'Automatic', // Added transmission
                notes: 'Please come to the main gate.',
                ...trip
            };

            setRide(formattedRide);
            setStatus('request');
        });

        return () => {
            newSocket.disconnect();
        };
    }, [status, user]);


    // --- Handlers ---
    const handleGoOnline = async () => {
        if (!user) return;
        try {
            const res = await api.put('/drivers/status', { status: 'online' });
            if (res.success) {
                setStatus('online');
            }
        } catch (err) {
            console.error("Failed to go online", err);
        }
    };

    const handleGoOffline = async () => {
        if (!user) return;
        try {
            const res = await api.put('/drivers/status', { status: 'offline' });
            if (res.success) {
                setStatus('offline');
                setRide(null);
            }
        } catch (err) {
            console.error("Failed to go offline", err);
        }
    };

    const handleAcceptRide = async () => {
        if (!ride) return;
        // Call API to accept
        setStatus('pickup_nav');
    };

    const handleRejectRide = () => {
        setStatus('online');
        setRide(null);
    };

    const handleDevSimulateRequest = () => {
        if (status !== 'online') {
            alert("Go online first!");
            return;
        }
        const mockRide = {
            rideId: "RID-" + Math.floor(Math.random() * 1000),
            passenger: {
                name: "Rahul Sharma",
                rating: 4.8,
                image: "/rider-app-assets/user-avatar.png",
                isVerified: true
            },
            pickup: {
                address: "Hitech City, Hyderabad",
                lat: 17.4435,
                lng: 78.3772,
                distance: "0.8 km"
            },
            dropoff: {
                address: "Jubilee Hills, Hyderabad",
                lat: 17.4326,
                lng: 78.4071
            },
            fare: "285",
            distance: "5.2 km",
            duration: "18 mins",
            otp: "4521",
            type: "Ride Mini",
            vehicleType: "Sedan",
            transmission: "Manual", // Added transmission
            notes: "I have luggage."
        };
        setRide(mockRide);
        setStatus('request');
    };

    const handleConfirmArrival = async () => {
        if (!ride) return;
        setStatus('arrived_pickup');
    };

    const handleInitiateOtp = () => setStatus('otp_verification');
    const handleVerifyOtp = async (otp: string) => setStatus('in_progress');
    const handleCompleteTrip = async () => setStatus('completed');
    const handleCloseSummary = () => { setStatus('online'); setRide(null); };
    const handleContact = () => alert("Calling rider...");

    // Map Visibility Logic
    const isMapVisible = true; // Always visible in new layout

    // Determine Map Center
    const currentLoc = realLocation ? { lat: realLocation.lat, lng: realLocation.lng, name: realLocation.name } : DUMMY_DRIVER_LOC;

    return (
        <div
            className="hidden md:block max-w-[1600px] mx-auto p-4 lg:p-6 h-[calc(100vh-64px)] overflow-y-auto bg-slate-50 dark:bg-slate-950 transition-opacity duration-300"
            onMouseMove={(e) => {
                if (isResizingRef.current && containerRef.current) {
                    const container = containerRef.current.getBoundingClientRect();
                    const newLeftWidth = ((e.clientX - container.left) / container.width) * 100;
                    if (newLeftWidth > 20 && newLeftWidth < 60) {
                        setLeftPanelWidth(newLeftWidth);
                    }
                }
            }}
            onMouseUp={() => { isResizingRef.current = false; }}
            onMouseLeave={() => { isResizingRef.current = false; }}
        >

            <div
                ref={containerRef}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm min-h-full flex flex-col"
            >
                {/* --- SPLIT VIEW AREA --- */}
                <div className="flex-1 flex overflow-hidden min-h-[450px] border-b border-slate-100 dark:border-slate-800">

                    {/* LEFT PANEL: RESIZABLE */}
                    <div
                        className="flex flex-col relative z-20 bg-white dark:bg-slate-900 overflow-hidden border-r border-slate-100 dark:border-slate-800"
                        style={{ width: `${leftPanelWidth}%`, minWidth: '320px' }}
                    >
                        {/* Background Decor (Matching Rider App) */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl -ml-24 -mt-24 pointer-events-none"></div>

                        {/* HEADER: Minimal Status */}
                        <div className="flex items-center justify-between p-3 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-30 sticky top-0">
                            <div className="flex items-center gap-2">
                                {status !== 'offline' && (
                                    <span className="relative flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                    </span>
                                )}
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {status === 'offline' ? 'Offline' : 'Online'}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">



                                {/* Power Button (Toggle Offline) */}
                                <button
                                    onClick={status === 'offline' ? handleGoOnline : handleGoOffline}
                                    className={`p-1.5 rounded-full transition-colors ${status === 'offline' ? 'bg-slate-100 hover:bg-slate-200 text-slate-500' : 'bg-red-50 hover:bg-red-100 text-red-500'}`}
                                >
                                    <Power size={14} />
                                </button>
                            </div>
                        </div>

                        {/* CONTENT: Scrollable */}
                        <div className="flex-1 overflow-y-auto relative z-10 p-0">

                            {/* OFFLINE STATE */}
                            {status === 'offline' && (
                                <div className="h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
                                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3">
                                        <MapPin size={24} className="opacity-20" />
                                    </div>
                                    <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300">Offline</h3>
                                    <Button onClick={handleGoOnline} size="sm" className="mt-4 bg-emerald-600 hover:bg-emerald-700">Go Online</Button>
                                </div>
                            )}

                            {/* ONLINE (SEARCHING) STATE */}
                            {status === 'online' && !ride && (
                                <div className="h-full flex flex-col items-center justify-center p-6 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-50/30 via-transparent to-transparent dark:from-emerald-900/10 z-0"></div>

                                    {/* New WiFi Loader */}
                                    <div className="relative z-10 cursor-pointer p-8 transition-transform hover:scale-105 active:scale-95" onClick={handleDevSimulateRequest}>
                                        <WiFiLoader text="finding requests..." />
                                    </div>
                                </div>
                            )}

                            {/* INCOMING REQUEST */}
                            {status === 'request' && ride && (
                                <IncomingRequestPanel
                                    ride={ride}
                                    onAccept={handleAcceptRide}
                                    onDecline={handleRejectRide}
                                />
                            )}

                            {/* ACTIVE TRIP */}
                            {(status === 'pickup_nav' || status === 'arrived_pickup' || status === 'otp_verification' || status === 'in_progress') && ride && (
                                <DriverTripControls
                                    status={status}
                                    passengerName={ride.passenger.name}
                                    passengerRating={ride.passenger.rating}
                                    pickupLocation={ride.pickup.address}
                                    dropoffLocation={ride.dropoff.address}
                                    fare={ride.fare}
                                    otpCode={ride.otp}
                                    onArrive={handleConfirmArrival}
                                    onInitiateOtp={handleInitiateOtp}
                                    onVerifyOtp={handleVerifyOtp}
                                    onStartTrip={() => { }}
                                    onCompleteTrip={handleCompleteTrip}
                                    onContact={handleContact}
                                    onEmergency={() => alert("SOS")}
                                />
                            )}

                            {/* COMPLETED */}
                            {status === 'completed' && ride && (
                                <RideCompletionSummary
                                    ride={ride}
                                    onClose={handleCloseSummary}
                                />
                            )}
                        </div>
                    </div>

                    {/* DRAGGABLE DIVIDER */}
                    <div
                        className="w-1 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 cursor-col-resize transition-colors z-30 flex items-center justify-center group relative"
                        onMouseDown={() => { isResizingRef.current = true; }}
                    >
                        <div className="h-8 w-1 bg-slate-300 dark:bg-slate-600 rounded-full group-hover:bg-white transition-colors"></div>
                    </div>

                    {/* RIGHT PANEL: MAP */}
                    <div className="flex-1 relative bg-slate-100 dark:bg-slate-950 min-w-[30%]">
                        <MapContainer
                            startLocation={currentLoc}
                            pickup={ride?.pickup}
                            dropoff={ride?.dropoff}
                            routeStatus={status === 'request' ? 'request' : status}
                            className="h-full w-full"
                        />
                    </div>
                </div>

                {/* --- BOTTOM: OVERVIEW SECTION --- */}
                <div className="p-4 pt-0 bg-transparent">
                    <DriverOverviewSection
                        earnings={{
                            today: currentDriver?.earnings?.today || 0,
                            week: currentDriver?.earnings?.week || 0
                        }}
                        trips={currentDriver?.totalTrips || 0}
                        hours={currentDriver?.statistics?.onlineHours || 0}
                        rating={currentDriver?.rating || 5.0}
                        busyArea={currentDriver?.city || "Hitech City"}
                    />
                </div>

            </div>
        </div>
    );
}

DriverDashboard.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout disableScroll={true}>{page}</DriverLayout>;
};
=======
import React from 'react';

export default function DriverDashboard() {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Driver Dashboard</h1>
        </div>
    );
}
>>>>>>> origin/feature/all-ui-updates
