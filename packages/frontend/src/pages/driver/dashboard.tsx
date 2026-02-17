import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { ChevronRight, Phone, X, MapPin, Search, RotateCw, Power } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { MapContainer } from '@/components/map/MapContainer';
import { IncomingRequestPanel } from '@/components/driver/booking/IncomingRequestPanel';
import { DriverTripControls } from '@/components/driver/booking/DriverTripControls';
import { RideCompletionSummary } from '@/components/driver/booking/RideCompletionSummary';
import { DriverOverviewSection } from '@/components/driver/dashboard/DriverOverviewSection';
import { DriverOnboardingStatusCard } from '@/components/driver/dashboard/DriverOnboardingStatusCard';
import { LocationPermission } from '@/components/shared/LocationPermission';
import { io } from 'socket.io-client';
import { api } from '@/services/api';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';
import { useAuth } from '@/context/AuthContext';
import { socketService } from '@/services/socket';
import { DriverOnlineIdle, DriverIncomingRequest, DriverArrivedDestination, DriverPaymentConfirmation, DriverRideCompleted, DriverActiveTrip } from '@/components/driver/home/DriverComponents';

// --- Types ---
type DriverStatus = 'offline' | 'online' | 'searching' | 'request' | 'pickup_nav' | 'arrived_pickup' | 'otp_verification' | 'in_progress' | 'arrived_destination' | 'payment' | 'completed';

// --- Dummy Data ---


const DUMMY_DRIVER_LOC = { lat: 17.4400, lng: 78.3800, name: "Madhapur, Hyderabad" }; // Nearby

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
};

export default function DriverDashboard() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isResizingRef = useRef(false);
    const router = useRouter();
    const [leftPanelWidth, setLeftPanelWidth] = useState(35); // Initial %

    // --- State ---
    const [status, setStatus] = useState<DriverStatus>('offline');
    const [ride, setRide] = useState<any>(null);
    const [isQueueModeOn, setIsQueueModeOn] = useState(false);

    // Onboarding State (Mocked)
    const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
    const [onboardingStep, setOnboardingStep] = useState(1);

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

        // Use the singleton socket service which handles Auth Token
        const newSocket = socketService.connect();
        setSocket(newSocket);

        const onConnect = () => {
            console.log("[Dashboard] Socket connected, registering driver...", user.id);
            // We still emit this so TripService tracks the socket ID mapping
            newSocket.emit('register-driver', user);
        };

        if (newSocket.connected) {
            onConnect();
        } else {
            newSocket.on('connect', onConnect);
        }

        const onNewRide = (trip: any) => {
            if (status !== 'online') return;

            console.log("[Dashboard] Adding New Ride Request:", trip);
            // Verify if trip has rider info
            const rider = trip.rider || {};

            const formattedRide = {
                rideId: trip._id,
                passenger: {
                    name: rider.name || "Rider",
                    rating: rider.rating || 5.0,
                    image: rider.profileImage || "/rider-app-assets/user-avatar.png",
                    isVerified: rider.isVerified || false,
                    phone: rider.phone
                },
                pickup: {
                    address: trip.pickup.address || trip.pickup.name,
                    lat: trip.pickup.lat,
                    lng: trip.pickup.lng,
                    distance: `${(trip.distance || 0).toFixed(1)} km`
                },
                dropoff: {
                    address: trip.dropoff.address || trip.dropoff.name,
                    lat: trip.dropoff.lat,
                    lng: trip.dropoff.lng
                },
                fare: trip.fare,
                distance: `${(trip.distance || 0).toFixed(1)} km`,
                duration: `${(trip.duration || 0).toFixed(0)} mins`,
                otp: trip.otp,
                type: 'Ride',
                vehicleType: trip.vehicleType,
                transmission: trip.transmission || 'Auto',
                notes: trip.notes || '',
                ...trip
            };

            setRide(formattedRide);
            setStatus('request');
        };

        const onRideTaken = (data: { rideId: string }) => {
            // If another driver took it, clear it
            setRide((prev: any) => {
                if (prev && prev.rideId === data.rideId) {
                    setStatus('online');
                    return null;
                }
                return prev;
            });
        };

        newSocket.on('NEW_RIDE_REQUEST', onNewRide);
        newSocket.on('RIDE_TAKEN', onRideTaken);

        return () => {
            newSocket.off('connect', onConnect);
            newSocket.off('NEW_RIDE_REQUEST', onNewRide);
            newSocket.off('RIDE_TAKEN', onRideTaken);
        };
    }, [status, user]);


    // --- Handlers ---
    const handleGoOnline = async () => {
        // Optimistic update for better UX
        setStatus('online');

        if (!user) return;
        try {
            const res = await api.put('/drivers/status', { status: 'online' });
            if (!res.success) {
                console.error("API failed to set online status", res.error);
                // Optionally revert if critical, but for now we keep the UI responsive
            }
        } catch (err) {
            console.error("Failed to go online", err);
        }
    };

    const handleGoOffline = async () => {
        // Optimistic update
        setStatus('offline');
        setRide(null);

        if (!user) return;
        try {
            const res = await api.put('/drivers/status', { status: 'offline' });
            if (!res.success) {
                console.error("API failed to set offline status", res.error);
            }
        } catch (err) {
            console.error("Failed to go offline", err);
        }
    };

    const handleAcceptRide = async () => {
        if (!ride) return;
        try {
            const res = await api.post(`/trips/${ride.rideId}/driver-accept`, {
                driverInfo: {
                    location: realLocation
                }
            });

            if (res || res.status === 'DRIVER_ACCEPTED') {
                setStatus('pickup_nav');
            } else {
                console.error("Failed to accept ride", res);
                setStatus('online');
                setRide(null);
            }
        } catch (err) {
            console.error("Error accepting ride:", err);
            // fallback for now
            setStatus('online');
            setRide(null);
        }
    };

    const handleRejectRide = () => {
        setStatus('online');
        setRide(null);
    };

    const handleCancelRide = () => {
        // In a real app, this might involve an API call to cancel the active trip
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
                image: "https://randomuser.me/api/portraits/men/32.jpg",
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

    // Map Driver Status to Map Visual Status
    const getMapStatus = (s: DriverStatus): any => {
        switch (s) {
            case 'offline':
            case 'online':
            case 'searching': return 'idle'; // State 1: Only Driver Icon
            case 'request': return 'incoming_request'; // State 2: Request (No Route, Just Points)
            case 'pickup_nav': return 'driver_en_route'; // State 4: En Route (Driver -> Pickup)
            case 'arrived_pickup': return 'driver_arrived'; // State 5: Arrived
            case 'otp_verification': return 'driver_arrived'; // State 6: OTP (Static at Pickup)
            case 'in_progress': return 'ride_in_progress'; // State 7: In Progress (Driver -> Dropoff Route)
            case 'arrived_destination': return 'arrived_dest'; // State 8: Arrived Dropoff
            case 'payment': return 'payment_pending'; // State 9: Payment (Static Destination)
            case 'completed': return 'idle'; // State 10: Complete (Reset)
            default: return 'idle';
        }
    };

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
                {/* Onboarding Status Card */}
                <DriverOnboardingStatusCard
                    currentStep={onboardingStep}
                    isOnboardingCompleted={isOnboardingCompleted}
                    onAction={() => router.push('/driver/onboarding')}
                />

                {/* --- SPLIT VIEW AREA --- */}
                <div className="flex-1 flex overflow-hidden min-h-[450px] border-b border-slate-100 dark:border-slate-800">

                    {/* LEFT PANEL: RESIZABLE */}
                    <div
                        className="flex flex-col relative z-20 bg-white dark:bg-slate-900 overflow-hidden border-r border-slate-100 dark:border-slate-800"
                        style={{ width: `${leftPanelWidth}%`, minWidth: '320px' }}
                    >

                        {/* OFFLINE STATE (Use DriverOnlineIdle but with offline status if needed, or custom) */}
                        {status === 'offline' && (
                            <div className="h-full flex flex-col items-center justify-center p-6 text-center text-slate-400">
                                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3">
                                    <MapPin size={24} className="opacity-20" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-600 dark:text-slate-300">You are Offline</h3>
                                <p className="text-xs text-slate-400 mb-4">Go online to start receiving requests</p>
                                <Button onClick={handleGoOnline} size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20 shadow-lg">Go Online</Button>
                            </div>
                        )}

                        {/* ONLINE (IDLE) STATE - New Component */}
                        {status === 'online' && !ride && (
                            <div className="h-full">
                                <DriverOnlineIdle onGoOffline={handleGoOffline} />
                            </div>
                        )}

                        {/* INCOMING REQUEST - New Component */}
                        {status === 'request' && ride && (
                            <IncomingRequestPanel
                                key={ride.rideId}
                                ride={{
                                    ...ride,
                                    pickup: {
                                        ...ride.pickup,
                                        distance: `${calculateDistance(currentLoc.lat, currentLoc.lng, ride.pickup.lat, ride.pickup.lng)} km`
                                    }
                                }}
                                onAccept={handleAcceptRide}
                                onDecline={handleRejectRide}
                            />
                        )}

                        {/* ACTIVE TRIP - Keep existing controls for now */}

                        {/* ACTIVE TRIP - Unified Component */}
                        {['pickup_nav', 'arrived_pickup', 'otp_verification', 'in_progress'].includes(status) && ride && (
                            <DriverActiveTrip
                                ride={ride}
                                status={status}
                                currentLocation={currentLoc}
                                onNavigate={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${status === 'in_progress' ? `${ride.dropoff.lat},${ride.dropoff.lng}` : `${ride.pickup.lat},${ride.pickup.lng}`}`, '_blank')}
                                onCall={handleContact}
                                onMessage={() => { }}
                                onCancel={handleCancelRide}
                                onArrive={handleConfirmArrival}
                                onStartRide={(otp: string) => handleVerifyOtp(otp)}
                                onCompleteRide={() => setStatus('arrived_destination')}
                                onHelp={() => alert("SOS Triggered")}
                            />
                        )}

                        {/* ARRIVED DESTINATION */}
                        {status === 'arrived_destination' && ride && (
                            <DriverArrivedDestination
                                ride={ride}
                                onProceedToPayment={() => setStatus('payment')}
                            />
                        )}

                        {/* PAYMENT CONFIRMATION */}
                        {status === 'payment' && ride && (
                            <DriverPaymentConfirmation
                                ride={ride}
                                onConfirm={() => setStatus('completed')}
                            />
                        )}

                        {/* RIDE COMPLETED */}
                        {status === 'completed' && (
                            <DriverRideCompleted
                                onGoOnline={() => {
                                    setStatus('online');
                                    setRide(null);
                                }}
                            />
                        )}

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
                            driverLocation={currentLoc}
                            pickup={ride?.pickup}
                            dropoff={ride?.dropoff}
                            routeStatus={getMapStatus(status)}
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
