import React, { useState, useEffect } from 'react';
import { ChevronRight, Phone, X, MapPin, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { MapContainer } from '@/components/map/MapContainer';
import { RideRequest } from '@/components/driver/booking/RideRequest';
import { DriverTripControls } from '@/components/driver/booking/DriverTripControls';
import { RideCompletionSummary } from '@/components/driver/booking/RideCompletionSummary';
import { StatusHeader } from '@/components/driver/dashboard/StatusHeader';
import { OfflineScreen } from '@/components/driver/dashboard/OfflineScreen';
import { OnboardingCards } from '@/components/driver/onboarding/OnboardingCards';
import { DriverHomeStats } from '@/components/driver/dashboard/DriverHomeStats';
import { LocationPermission } from '@/components/shared/LocationPermission';
import { io } from 'socket.io-client';
import { api } from '@/services/api';

// --- Types ---
type DriverStatus = 'offline' | 'online' | 'searching' | 'request' | 'pickup_nav' | 'arrived_pickup' | 'otp_verification' | 'in_progress' | 'completed';

// --- Dummy Data ---
// Phase 1 Data
const DRIVER_PHASE1_DATA = {
    name: "Suresh Kumar",
    status: "Pending", // Pending, Approved, Rejected
    profileCompletion: 70,
    stats: {
        trips: 0,
        earnings: 0,
        hours: 0
    }
};

// Phase 2 Data
const DRIVER_PHASE2_DATA = {
    earnings_today: 850,
    rides_today: 4
};

const DUMMY_RIDE = {
    rideId: "RID202",
    passenger: {
        name: "Rahul",
        rating: 4.8,
        image: "/rider-app-assets/user-avatar.png"
    },
    pickup: {
        address: "Hitech City, Hyderabad",
        lat: 17.4435,
        lng: 78.3772
    },
    dropoff: {
        address: "Jubilee Hills, Hyderabad",
        lat: 17.4326,
        lng: 78.4071
    },
    fare: "285",
    distance: "5.2 km",
    duration: "18 mins",
    otp: "4521"
};

const DUMMY_DRIVER_LOC = { lat: 17.4400, lng: 78.3800 }; // Nearby

export default function DriverDashboard() {
    // --- State ---
    const [status, setStatus] = useState<DriverStatus>('online'); // Start online for verified drivers
    const [ride, setRide] = useState<any>(null);
    const [showRideRequest, setShowRideRequest] = useState(false);
    const [isQueueModeOn, setIsQueueModeOn] = useState(false);
    const [isHeatmapOn, setIsHeatmapOn] = useState(false);

    // Socket & Data
    const [socket, setSocket] = useState<any>(null);

    // Modals & Flows
    const [isLocationCheckOpen, setIsLocationCheckOpen] = useState(false);
    const [showLocationPermission, setShowLocationPermission] = useState(false);
    const [isPhotoUploadOpen, setIsPhotoUploadOpen] = useState(false);
    const [isCallActive, setIsCallActive] = useState(false);
    const [isChatActive, setIsChatActive] = useState(false);

    // Toggle for simulation purposes
    const [isVerified, setIsVerified] = useState(true); // Default to verified

    // Driver Profile State
    const [currentDriver, setCurrentDriver] = useState<any>(null);

    // Fetch Driver Profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Hardcoded ID 1 for now, or get from auth context
                const res = await api.get('/drivers/profile');
                setCurrentDriver(res);
            } catch (error) {
                console.error("Failed to fetch driver profile, using fallback", error);

                // Fallback / Mock Data if backend not ready or auth missing
                setCurrentDriver({
                    id: 'driver-real-1',
                    name: DRIVER_PHASE1_DATA.name,
                    rating: 4.9,
                    vehicleType: 'Sedan',
                    vehicleModel: 'Swift Dzire',
                    vehicleNumber: 'TS 09 XX 9999',
                    phone: '+91 98765 43210',
                    currentLocation: DUMMY_DRIVER_LOC
                });
            }
        };
        fetchProfile();
    }, []);

    useEffect(() => {
        // Initialize Socket
        const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://127.0.0.1:4001');
        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log('Driver App connected to socket');
        });

        // Listen for new trips - Only process if driver is online
        newSocket.on('new-trip-available', (trip: any) => {
            // Critical: Only accept ride requests when driver is online
            if (status !== 'online') {
                console.log('Ride request ignored - Driver is offline');
                return;
            }

            console.log('New Trip Received:', trip);

            const formattedRide = {
                rideId: trip.id,
                passenger: {
                    name: "Rahul",
                    rating: 4.8,
                    image: "/rider-app-assets/user-avatar.png"
                },
                pickup: trip.pickup,
                dropoff: trip.dropoff,
                fare: trip.fare,
                distance: `${trip.distanceKm || trip.distance} km`,
                duration: `${trip.estimatedArrivalMins || trip.duration} mins`,
                otp: trip.otp,
                ...trip
            };

            setRide(formattedRide);
            setStatus('request');
            setShowRideRequest(true);
        });

        newSocket.on('trip-updated', (updatedTrip: any) => {
            if (ride && updatedTrip.id === ride.rideId) {
                if (updatedTrip.status === 'cancelled') {
                    alert('Rider cancelled the trip.');
                    handleGoOnline(); // Reset
                }
            }
        });

        return () => {
            newSocket.disconnect();
        };
    }, [status, ride]);

    // Register/Deregister driver based on online status
    useEffect(() => {
        if (!socket || !currentDriver) return;

        if (status === 'online') {
            // Register driver when going online
            socket.emit('register-driver', currentDriver);
            console.log('✅ Driver registered as ONLINE');
        } else if (status === 'offline') {
            // Deregister driver when going offline
            socket.emit('deregister-driver', currentDriver.id);
            console.log('⛔ Driver deregistered - OFFLINE (notifications stopped)');
        }
    }, [status]); // Only re-run when status changes, not on socket/currentDriver changes

    // Real-time Location Emissions
    useEffect(() => {
        if (!socket || status === 'offline' || !currentDriver) return;

        const interval = setInterval(() => {
            // Mock Location with Jitter
            const jitteredLoc = {
                lat: DUMMY_DRIVER_LOC.lat + (Math.random() - 0.5) * 0.0001,
                lng: DUMMY_DRIVER_LOC.lng + (Math.random() - 0.5) * 0.0001
            };

            socket.emit('update-location', {
                driverId: currentDriver.id,
                location: jitteredLoc,
                tripId: ride?.rideId
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [socket, status, currentDriver, ride]);

    // --- Handlers ---
    const handleToggleOnline = (e: React.ChangeEvent<HTMLInputElement>) => {
        const isChecked = e.target.checked;

        if (isChecked) {
            // Trying to go online - show location permission first
            e.preventDefault();
            setShowLocationPermission(true);
        } else {
            // Going offline - immediate
            setStatus('offline');
            setRide(null);
            console.log('🔴 Driver went OFFLINE - No longer receiving ride requests');
        }
    };

    const handleGoOnline = () => {
        if (!isVerified) return;
        setShowLocationPermission(true);
    };

    const handleLocationGranted = (location: { lat: number; lng: number }) => {
        setShowLocationPermission(false);
        setIsLocationCheckOpen(true);

        // Simulate checking location with shorter timeout
        setTimeout(() => {
            setIsLocationCheckOpen(false);
            setStatus('online'); // Set to online after location is verified
            console.log('✅ Driver is now ONLINE and ready to receive rides');
        }, 1500); // Reduced from 2000ms to 1500ms
    };

    const handleGoOffline = () => {
        setStatus('offline');
        setRide(null);
    };

    const handleAcceptRide = async () => {
        if (!ride) return;

        try {
            // Call Backend to Accept
            await api.post(`/trips/${ride.rideId}/driver-accept`, currentDriver);

            setShowRideRequest(false);
            setStatus('pickup_nav');

        } catch (error) {
            console.error('Failed to accept ride:', error);
            alert('Failed to accept ride. It might have been taken.');
            setStatus('online');
            setRide(null);
        }
    };

    const handleRejectRide = () => {
        setShowRideRequest(false);
        setStatus('online');
        setRide(null);
    };

    const handleConfirmArrival = async () => {
        if (!ride) return;
        try {
            await api.put(`/trips/${ride.rideId}/status`, { status: 'arrived' });
            setStatus('arrived_pickup');
        } catch (e) { console.error(e); }
    };

    const handleInitiateOtp = () => {
        setStatus('otp_verification');
    };

    const handleVerifyOtp = async (otp: string) => {
        try {
            // Verify OTP via Backend
            await api.put(`/trips/${ride.rideId}/status`, { status: 'in_progress', otp });
            setStatus('in_progress');
        } catch (e) {
            console.error(e);
            alert("Invalid OTP. Please check with rider.");
        }
    };

    const handleCompleteTrip = async () => {
        if (!ride) return;
        try {
            await api.put(`/trips/${ride.rideId}/status`, { status: 'completed' });
            setStatus('completed');
        } catch (e) { console.error(e); }
    };

    const handleCloseSummary = () => {
        setStatus('online');
        setRide(null);
    };

    const handleContact = () => {
        setIsCallActive(true);
        setTimeout(() => setIsCallActive(false), 3000); // Auto close mock call
    };

    // --- View: Phase 1 (Verification Pending) ---
    if (!isVerified) {
        // ... existing code ...
    }

    // --- View: Phase 2 (Live Dashboard) ---
    // Map should only be visible when there's an active ride
    const isMapVisible = ride && (status === 'pickup_nav' || status === 'arrived_pickup' || status === 'otp_verification' || status === 'in_progress');

    return (
        <>
            <div className={`relative h-full w-full flex flex-col bg-slate-50 dark:bg-slate-950 ${isMapVisible ? 'overflow-hidden' : 'overflow-y-auto'}`}>

                {/* --- Map Layer (INTERACTIVE) - Only show during active ride --- */}
                <div className={`absolute inset-0 z-0 transition-opacity duration-500 ${isMapVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    {isMapVisible && ride && (
                        <MapContainer
                            startLocation={DUMMY_DRIVER_LOC}
                            pickup={ride?.pickup}
                            dropoff={ride?.dropoff}
                            routeStatus={status}
                            className="h-full w-full"
                        />
                    )}
                </div>

                {/* --- Header Overlay (Phase 2) --- */}
                <StatusHeader
                    status={status}
                    earnings={DRIVER_PHASE2_DATA.earnings_today}
                    isQueueModeOn={isQueueModeOn}
                    onToggleQueueMode={() => setIsQueueModeOn(!isQueueModeOn)}
                    onGoOffline={handleGoOffline}
                    onGoOnline={handleGoOnline}
                />

                {/* --- Location Check Modal (Pop-up) --- */}
                {isLocationCheckOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl w-full max-w-xs shadow-2xl flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-4 animate-bounce">
                                <MapPin size={32} className="text-blue-500" />
                            </div>
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Locating You</h3>
                            <p className="text-sm text-slate-500 mb-6">Accessing GPS to find rides near you...</p>
                            <Loader2 size={24} className="text-slate-400 animate-spin" />
                        </div>
                    </div>
                )}

                {/* --- Call Active Overlay --- */}
                {isCallActive && (
                    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-4 animate-in slide-in-from-top-4">
                        <Phone size={20} className="animate-pulse" />
                        <span className="font-bold text-sm">Calling Rahul...</span>
                        <button onClick={() => setIsCallActive(false)} className="bg-white/20 p-1 rounded-full hover:bg-white/30"><X size={14} /></button>
                    </div>
                )}



                {/* --- Location Permission Modal --- */}
                {showLocationPermission && (
                    <LocationPermission
                        appType="driver"
                        onPermissionGranted={handleLocationGranted}
                        onPermissionDenied={() => setShowLocationPermission(false)}
                    />
                )}

                {/* --- Home Dashboard (Online or Offline - No Active Ride) --- */}
                {!ride && (status === 'online' || status === 'offline') && !isLocationCheckOpen && !showLocationPermission && (
                    <div className="relative z-10 h-full">
                        <DriverHomeStats
                            earnings={{
                                today: DRIVER_PHASE2_DATA.earnings_today,
                                week: 8500,
                                month: 32000
                            }}
                            trips={{
                                today: DRIVER_PHASE2_DATA.rides_today,
                                week: 28,
                                total: 1247
                            }}
                            rating={4.8}
                            onlineHours={6}
                            isOnline={status === 'online'}
                            driverName={currentDriver?.name}
                            onToggleOnline={handleToggleOnline}
                        />
                    </div>
                )}


                {/* --- Ride Request Overlay --- */}
                {status === 'request' && ride && (
                    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-in fade-in duration-300">
                        <RideRequest
                            passengerName={ride.passenger.name}
                            passengerRating={ride.passenger.rating}
                            pickupLocation={ride.pickup.address}
                            dropoffLocation={ride.dropoff.address}
                            fare={ride.fare}
                            distance={ride.distance}
                            duration={ride.duration}
                            onAccept={handleAcceptRide}
                            onDecline={handleRejectRide}
                        />
                    </div>
                )}

                {/* --- Trip Controls (Bottom Sheet) --- */}
                {(status === 'pickup_nav' || status === 'arrived_pickup' || status === 'otp_verification' || status === 'in_progress') && ride && (
                    <div className="absolute bottom-0 left-0 right-0 z-30 animate-in slide-in-from-bottom-full duration-500">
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
                            onEmergency={() => alert("Contacting SOS...")}
                        />
                    </div>
                )}

                {/* --- Ride Completion Summary --- */}
                {status === 'completed' && ride && (
                    <div className="absolute inset-0 z-50 bg-white dark:bg-slate-950 animate-in zoom-in-95 duration-300">
                        <RideCompletionSummary
                            ride={ride}
                            onClose={handleCloseSummary}
                        />
                    </div>
                )}

            </div>
        </>
    );
}


DriverDashboard.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout disableScroll={true}>{page}</DriverLayout>;
};


// Helper icon
const HelpCircle = (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
    </svg>
);
