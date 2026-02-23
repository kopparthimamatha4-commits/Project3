import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { OnboardingStatusCard } from '@/components/rider/dashboard/OnboardingStatusCard';
import { MapContainer } from '@/components/map/MapContainer';
import { TopPlaces } from '@/components/rider/home/TopPlaces';
import { TopServices } from '@/components/rider/home/TopServices';
import { DesktopBookingFlow, DesktopSearching, DesktopDriverArrived, DesktopRideInProgress, DesktopPayment, DesktopPaymentWaiting, DesktopRating } from '@/components/rider/home/DesktopComponents';
import { RiderDriverAssigned } from '@/components/rider/booking/RiderDriverAssigned';
import { ChatPanel } from '@/components/rider/booking/ChatPanel';
import { CallChoiceModal } from '@/components/rider/booking/CallChoiceModal';
import { MobileHome } from '@/components/rider/mobile/MobileHome';
import { MobileLocationSelection } from '@/components/rider/mobile/MobileLocationSelection';
import { MobileSearching } from '@/components/rider/mobile/MobileSearching';
import { MobileDriverMatched } from '@/components/rider/mobile/MobileDriverMatched';
import { MobilePayment } from '@/components/rider/mobile/MobilePayment';
import { MobileRating } from '@/components/rider/mobile/MobileRating';
import { MobileHourly } from '@/components/rider/mobile/MobileHourly';
import { MobileOutstation } from '@/components/rider/mobile/MobileOutstation';
import { MobileSafe } from '@/components/rider/mobile/MobileSafe';
import { BottomNav } from '@/components/rider/layout/BottomNav';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { socketService } from '@/services/socket';
import { useCurrentLocation } from '@/hooks/useCurrentLocation';

// Async resolver for real coordinates via Backend (High Precision)
const resolveCoordinates = async (name: string, locationContext?: { lat: number, lng: number }) => {
    if (!name) return null;

    // 0. Handle "Current Location" explicitly
    if (name === 'Current Location' && locationContext) {
        return locationContext;
    }

    const query = name.toLowerCase().trim();

    // 1. Call Backend Location Service (Full Query)
    try {
        const res = await api.get(`/locations/search?q=${encodeURIComponent(query)}`);
        if (res && res.length > 0) {
            const bestMatch = res[0];
            console.log(`[LocationService] Resolved '${name}' (Full) to:`, bestMatch);
            return { lat: bestMatch.lat, lng: bestMatch.lng };
        }
    } catch (e) {
        console.warn("[LocationService] Backend resolution (Full) failed for:", name, e);
    }

    // 1b. Try splitting by comma if full query failed (e.g. "Inorbit Mall, Madhapur" -> "Inorbit Mall")
    if (query.includes(',')) {
        const simpleQuery = query.split(',')[0].trim();
        try {
            console.log(`[LocationService] Trying simple query: '${simpleQuery}'`);
            const res = await api.get(`/locations/search?q=${encodeURIComponent(simpleQuery)}`);
            if (res && res.length > 0) {
                const bestMatch = res[0];
                console.log(`[LocationService] Resolved '${name}' (Simple) to:`, bestMatch);
                return { lat: bestMatch.lat, lng: bestMatch.lng };
            }
        } catch (e) {
            console.warn("[LocationService] Backend resolution (Simple) failed for:", simpleQuery, e);
        }
    }

    // 2. Last Resort Fallback (Hitech City Center)
    console.warn("[LocationService] Fallback used for:", name);
    return { lat: 17.4400, lng: 78.3800 };
};

export default function RiderDashboard() {
    const router = useRouter();
    const { user } = useAuth();
    // ... (rest of component state)

    const containerRef = useRef<HTMLDivElement>(null);
    const isResizingRef = useRef(false);
    const [leftPanelWidth, setLeftPanelWidth] = useState(30);

    // Onboarding State
    const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
    const [onboardingStep, setOnboardingStep] = useState(1);

    const [view, setView] = useState<string>('IDLE');
    const [rideMode, setRideMode] = useState<'daily' | 'hourly' | 'outstation' | 'safe'>('daily');

    const [bookingData, setBookingData] = useState<any>(null);
    const [desktopPhase, setDesktopPhase] = useState<'search' | 'confirm'>('search');
    const [estimate, setEstimate] = useState<{ distance: string; duration: string } | null>(null);
    const [fares, setFares] = useState<any[]>([]);
    const [assignedDriver, setAssignedDriver] = useState<any>(null);
    const [otp, setOtp] = useState<string>('');
    const [isCallModalOpen, setIsCallModalOpen] = useState(false);

    // Location Hook
    const {
        location: realLocation,
        isEnabled: isLocationEnabled,
        toggleLocation: toggleLocationTracking,
        accuracy: locAccuracy
    } = useCurrentLocation();

    const [selectedDestination, setSelectedDestination] = useState<any>(null);
    const [riderProfile, setRiderProfile] = useState<any>(null);
    const [savedPlaces, setSavedPlaces] = useState<any[]>([]);

    useEffect(() => {
        // Access control is handled by RoleGuard in RiderLayout.
        if (!user || user.role !== 'rider') return;

        // Sync System State
        api.get('/trips/state/' + user.id).then(res => {
            if (res.ride) {
                setBookingData(res.ride);

                // Map backend status to frontend view
                const statusMap: Record<string, string> = {
                    'REQUESTED': 'FINDING_DRIVER',
                    'DRIVER_ACCEPTED': 'DRIVER_ACCEPTED',
                    'DRIVER_ON_THE_WAY': 'DRIVER_ON_THE_WAY',
                    'DRIVER_ARRIVED': 'DRIVER_ARRIVED',
                    'RIDE_STARTED': 'RIDE_IN_PROGRESS',
                    'ARRIVED_AT_DESTINATION': 'ARRIVED',
                    'RIDE_COMPLETED': 'COMPLETED',
                    'PAYMENT_COMPLETED': 'PAYMENT_CONFIRMED'
                };

                setView(statusMap[res.status] || res.status);

                if (res.ride.driver) {
                    setAssignedDriver(res.ride.driver);
                    setOtp(res.ride.otp);
                }
                socketService.joinRoom(res.ride._id);
            } else {
                setView('IDLE');
            }
        }).catch(err => console.error('Failed to sync state', err));

        api.get('/rider/profile').then(res => {
            if (res.success) {
                setRiderProfile(res.data);
                if (res.data.savedPlaces) setSavedPlaces(res.data.savedPlaces);
            }
        }).catch(err => console.error('Failed to fetch rider profile', err));
    }, [user, router]);

    const recentLocations = [
        { name: 'Inorbit Mall', address: 'Madhapur', lat: 17.4483, lng: 78.3915 },
        { name: 'Apollo Hospital', address: 'Film Nagar', lat: 17.4123, lng: 78.4382 }
    ];

    const mapStatus = useMemo(() => {
        if (view === 'location_input') return 'location_input';
        if (view === 'IDLE' || view === 'booking' || view === 'ROUTE_PREVIEW') {
            if (desktopPhase === 'confirm') return 'fare_confirm';
            return bookingData?.dropoff ? 'preview' : 'idle';
        }
        if (view === 'FINDING_DRIVER' || view === 'REQUESTED' || view === 'searching') return 'finding';
        if (view === 'DRIVER_ACCEPTED' || view === 'DRIVER_ON_THE_WAY') return 'driver_accepted';
        if (view === 'DRIVER_ARRIVED') return 'driver_arrived';
        if (view === 'RIDE_IN_PROGRESS' || view === 'RIDE_STARTED') return 'ride_in_progress';
        if (view === 'ARRIVED' || view === 'ARRIVED_AT_DESTINATION' || view === 'PAYMENT_PENDING') return 'payment_pending';
        if (view === 'COMPLETED' || view === 'completed' || view === 'PAYMENT_CONFIRMED' || view === 'rating') return 'completed';
        return 'idle';
    }, [view, bookingData, desktopPhase]);

    const nearbyDriversList = useMemo(() => {
        if (view === 'FINDING_DRIVER' || (view === 'booking' && bookingData?.pickup)) {
            const baseLat = bookingData?.pickup?.coords?.lat || bookingData?.pickup?.lat || realLocation?.lat || 17.3850;
            const baseLng = bookingData?.pickup?.coords?.lng || bookingData?.pickup?.lng || realLocation?.lng || 78.4867;
            return [
                { lat: baseLat + 0.002, lng: baseLng + 0.002 },
                { lat: baseLat - 0.0025, lng: baseLng + 0.001 },
                { lat: baseLat + 0.001, lng: baseLng - 0.003 },
            ];
        }
        return [];
    }, [view, realLocation, bookingData]);

    const handleMobileWhereTo = () => {
        setRideMode('daily');
        setSelectedDestination(null);
        setView('location_input');
    };

    const handleMobileLocationSelect = (loc: any) => {
        setRideMode('daily');
        setSelectedDestination(loc);
        setView('location_input');
    };

    const handleMobileModeSelect = (mode: string) => {
        setRideMode(mode as any);
        if (mode === 'daily') setView('booking');
        if (mode === 'hourly') setView('hourly_setup');
        if (mode === 'outstation') setView('outstation_setup');
        if (mode === 'safe') setView('safe_intro');
    };

    const handleMobileBack = () => setView('booking');

    const handleMobileFindDrivers = useCallback(async (data: any) => {
        setView('FINDING_DRIVER');

        const pickupCoords = await resolveCoordinates(data.pickup, realLocation ? { lat: realLocation.lat, lng: realLocation.lng } : undefined);
        const dropoffCoords = await resolveCoordinates(data.dropoff);

        const payload = {
            riderId: user?.id,
            pickup: { address: data.pickup, ...pickupCoords },
            dropoff: { address: data.dropoff, ...dropoffCoords },
            vehicleType: data.vehicleType || 'standard_bike',
            fare: data.fare || 0,
            distance: data.distance || 0,
            duration: data.duration || 0,
            status: 'FINDING_DRIVER' // Explicitly set status
        };

        try {
            const res = await api.post('/trips', payload);
            if (res) {
                setBookingData(res);
                socketService.joinRoom(res._id);
            }
        } catch (err) {
            console.error('Booking failed', err);
            alert('Failed to book ride.');
            setView('IDLE');
        }
    }, [realLocation, user, setView, setBookingData]);

    const handleDesktopLocationChange = useCallback(async (pickup: string, dropoff: string) => {
        if (pickup && dropoff) {
            // Async Resolution
            const pCoords = await resolveCoordinates(pickup, realLocation ? { lat: realLocation.lat, lng: realLocation.lng } : undefined);
            const dCoords = await resolveCoordinates(dropoff);

            // Update state with resolved coordinates
            if (pCoords && dCoords) {
                setBookingData({
                    pickup: { address: pickup, name: pickup, coords: pCoords },
                    dropoff: { address: dropoff, name: dropoff, coords: dCoords }
                });
                setView('ROUTE_PREVIEW');

                try {
                    // Send coordinates for accurate estimation
                    const res = await api.post('/trips/estimate', {
                        pickup,
                        dropoff,
                        pickupCoords: pCoords,
                        dropoffCoords: dCoords
                    });
                    setEstimate(res);
                } catch (err) {
                    console.error('Estimate failed', err);
                }
            }
        } else {
            setBookingData(null);
            setEstimate(null);
            setView('IDLE');
        }
    }, [realLocation, setBookingData, setView, setEstimate]);

    const handleDesktopPhaseChange = useCallback(async (phase: 'search' | 'confirm') => {
        setDesktopPhase(phase);
        if (phase === 'confirm' && bookingData) {
            try {
                const dist = estimate?.distance || '5 km';
                const res = await api.post('/trips/quote', { distance: dist });
                setFares(res.quotes);
            } catch (err) {
                console.error('Fares failed', err);
            }
        }
    }, [bookingData, estimate, setDesktopPhase, setFares]);

    const handleDesktopFindDrivers = useCallback(async (data: any) => {
        console.log('[Desktop] Find Drivers clicked with data:', data);

        // Resolve Coordinates Async
        const pickupCoords = await resolveCoordinates(data.pickup, realLocation ? { lat: realLocation.lat, lng: realLocation.lng } : undefined);
        const dropoffCoords = await resolveCoordinates(data.dropoff);

        if (!pickupCoords || !dropoffCoords) {
            alert('Could not resolve location coordinates. Please try a specific address.');
            return;
        }

        // Extract fare from selected vehicle type
        const selectedFare = fares.find(f => f.id === data.vehicleType);
        const fareAmount = selectedFare?.price || selectedFare?.fareDetails?.totalAmount || 0;

        // Extract distance and duration from estimate
        const distanceKm = estimate?.distance ? parseFloat(estimate.distance.replace(/[^\d.]/g, '')) || 5 : 5;
        const durationMin = estimate?.duration ? parseInt(estimate.duration.replace(/[^\d]/g, '')) || 15 : 15;

        const payload = {
            riderId: user?.id,
            pickup: {
                name: data.pickup,
                address: data.pickup,
                lat: pickupCoords.lat,
                lng: pickupCoords.lng
            },
            dropoff: {
                name: data.dropoff,
                address: data.dropoff,
                lat: dropoffCoords.lat,
                lng: dropoffCoords.lng
            },
            vehicleType: data.vehicleType || 'standard',
            serviceType: data.serviceType,
            ...(data.savedVehicleId && { vehicleId: data.savedVehicleId }),
            fare: fareAmount,
            distance: distanceKm,
            duration: durationMin,
            // Backend will set status to 'REQUESTED' and emit to nearby drivers
        };

        console.log('[Desktop] Creating ride with payload:', payload);

        try {
            setView('FINDING_DRIVER');
            const res = await api.post('/trips', payload);
            console.log('[Desktop] Ride created:', res);

            if (res && res._id) {
                setBookingData(res);
                // Join socket room for real-time driver updates
                socketService.joinRoom(res._id);
            }
        } catch (err: any) {
            console.error('[Desktop] Booking failed:', err);
            alert(err.response?.data?.error || 'Failed to create ride request');
            setView('IDLE');
        }
    }, [realLocation, user, fares, estimate, setView, setBookingData]);

    useEffect(() => {
        const socket = socketService.connect();
        if (!socket) return;

        socket.on('DRIVER_ACCEPTED', (data: any) => {
            console.log('[Rider Socket] ===== DRIVER ACCEPTED =====');
            console.log('[Rider Socket] Full data received:', JSON.stringify(data, null, 2));
            console.log('[Rider Socket] Driver info:', data.driver);
            console.log('[Rider Socket] OTP:', data.otp);
            console.log('[Rider Socket] Ride data:', data.ride);

            setAssignedDriver(data.driver);
            setBookingData(data.ride);
            setOtp(data.otp); // OTP is now at top level
            setView('DRIVER_ACCEPTED');

            console.log('[Rider Socket] State updated - transitioning to DRIVER_ACCEPTED view');
            console.log('[Rider Socket] ===== END DRIVER ACCEPTED =====');
        });

        socket.on('DRIVER_ARRIVED', () => {
            console.log('[Socket] Driver arrived');
            setView('DRIVER_ARRIVED');
        });

        socket.on('RIDE_STARTED', () => {
            console.log('[Socket] Ride started');
            setView('RIDE_IN_PROGRESS');
        });

        socket.on('RIDE_ARRIVED', () => {
            console.log('[Socket] Ride arrived at destination');
            setView('ARRIVED');
        });

        socket.on('WAITING_FOR_DRIVER_CONFIRMATION', () => {
            console.log('[Socket] Waiting for payment');
            setView('PAYMENT_PENDING');
        });

        socket.on('RIDE_COMPLETED', () => {
            console.log('[Socket] Ride completed');
            setView('COMPLETED');
        });

        socket.on('RIDE_CANCELLED', () => {
            console.log('[Socket] Ride cancelled');
            setBookingData(null);
            setView('IDLE');
        });

        socket.on('DRIVER_LOCATION_UPDATE', (data: any) => {
            console.log('[Rider Socket] Driver location update received:', {
                location: data.location,
                timestamp: data.timestamp,
                driverId: data.driverId
            });

            if (assignedDriver) {
                // Smooth update - React will batch this with other state updates
                setAssignedDriver((prev: any) => {
                    if (!prev) return prev;

                    return {
                        ...prev,
                        location: data.location,
                        lastLocationUpdate: data.timestamp || new Date().toISOString()
                    };
                });

                console.log('[Rider Socket] Driver location updated in state');
            } else {
                console.warn('[Rider Socket] Received location update but no assigned driver');
            }
        });

        // Listen for ride status updates from state machine
        socket.on('RIDE_STATUS_UPDATE', (data: any) => {
            console.log('[Rider Socket] ===== RIDE STATUS UPDATE =====');
            console.log('[Rider Socket] New Status:', data.status);
            console.log('[Rider Socket] Timeline:', data.timeline);
            console.log('[Rider Socket] Timestamp:', data.timestamp);

            // Update booking data with new status and timeline
            setBookingData((prev: any) => {
                if (!prev) return prev;
                return {
                    ...prev,
                    status: data.status,
                    timeline: data.timeline
                };
            });

            // Update view based on status
            switch (data.status) {
                case 'DRIVER_ON_THE_WAY':
                    setView('DRIVER_ON_THE_WAY');
                    break;
                case 'DRIVER_ARRIVED':
                    setView('DRIVER_ARRIVED');
                    break;
                case 'RIDE_STARTED':
                    setView('RIDE_IN_PROGRESS');
                    break;
                case 'ARRIVED_AT_DESTINATION':
                    setView('ARRIVED');
                    break;
                case 'RIDE_COMPLETED':
                    setView('COMPLETED');
                    break;
                case 'PAYMENT_COMPLETED':
                    setView('PAYMENT_CONFIRMED');
                    break;
                case 'CANCELLED':
                    setView('IDLE');
                    setBookingData(null);
                    setAssignedDriver(null);
                    break;
                case 'EXPIRED':
                    setView('IDLE');
                    setBookingData(null);
                    break;
            }

            console.log('[Rider Socket] ===== END STATUS UPDATE =====');
        });

        socket.on('connect', () => {
            console.log('[Socket] Connected');
            if (bookingData?._id) {
                socketService.joinRoom(bookingData._id);
            }
        });

        return () => {
            socket.off('DRIVER_ACCEPTED');
            socket.off('DRIVER_ARRIVED');
            socket.off('RIDE_STARTED');
            socket.off('RIDE_ARRIVED');
            socket.off('WAITING_FOR_DRIVER_CONFIRMATION');
            socket.off('RIDE_COMPLETED');
            socket.off('RIDE_CANCELLED');
            socket.off('DRIVER_LOCATION_UPDATE');
        };
    }, [bookingData, assignedDriver, view]);

    const handleHourlyBook = (packageId: string, vehicleType: string) => console.log('Book Hourly:', packageId, vehicleType);
    const handleOutstationBook = (details: any) => console.log('Book Outstation:', details);
    const handleSafeProceed = () => console.log('Safe Ride Proceed');
    const handleMobileDriverCancel = () => { setAssignedDriver(null); setView('booking'); };
    const handleMobilePaymentComplete = () => setView('rating');
    const handleMobileRatingSubmit = () => { setView('booking'); };
    const handleMobileEndRide = () => setView('rating');

    return (
        <>
            <div
                className='hidden md:block max-w-[1600px] mx-auto p-6 h-[calc(100vh-64px)] overflow-y-auto'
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
                    className='bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden min-h-full flex flex-col'
                >
                    <OnboardingStatusCard
                        currentStep={onboardingStep}
                        isOnboardingCompleted={isOnboardingCompleted}
                        onAction={() => router.push('/rider/onboarding')}
                    />

                    <div className='flex-1 flex overflow-hidden min-h-[450px]'>
                        <div
                            className='flex flex-col border-r border-slate-100 dark:border-slate-800 bg-blue-50/30 dark:bg-slate-900 z-10 relative overflow-hidden'
                            style={{ width: `${leftPanelWidth}%`, minWidth: '320px' }}
                        >
                            <div className='absolute top-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -ml-24 -mt-24 pointer-events-none'></div>
                            <div className='absolute bottom-0 right-0 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl -mr-12 -mb-12 pointer-events-none'></div>

                            <div className='w-full h-full flex flex-col relative z-10 p-6 overflow-y-auto left-panel-scroll'>
                                {(view === 'IDLE' || view === 'booking' || view === 'location_input' || view === 'ROUTE_PREVIEW') && (
                                    <div className='flex-1'>
                                        <DesktopBookingFlow
                                            onFindDrivers={handleDesktopFindDrivers}
                                            destFromParent={selectedDestination}
                                            currentLocationName={realLocation?.name}
                                            onLocationChange={handleDesktopLocationChange}
                                            onPhaseChange={handleDesktopPhaseChange}
                                            estimate={estimate}
                                            fares={fares}
                                            vehicles={riderProfile?.riderProfile?.vehicles || []}
                                            savedPlaces={savedPlaces}
                                            onServiceChange={(service) => {
                                                if (service === 'Hourly Driver') setRideMode('hourly');
                                                else if (service === 'Outstation') setRideMode('outstation');
                                                else if (service === 'Night Driver') setRideMode('safe');
                                                else setRideMode('daily');
                                            }}
                                        />
                                    </div>
                                )}

                                {(view === 'FINDING_DRIVER' || view === 'REQUESTED') && (
                                    <DesktopSearching
                                        initialFare={bookingData?.fare || 0}
                                        onCancel={() => {
                                            api.post('/trips/' + bookingData?._id + '/cancel', {}).catch(console.error);
                                            setBookingData(null);
                                            setView('IDLE');
                                        }}
                                        onRetry={() => {
                                            if (bookingData?._id) {
                                                api.post('/trips/' + bookingData._id + '/retry', {}).catch(console.error);
                                            }
                                        }}
                                        onRebook={() => {
                                            if (bookingData?._id) {
                                                api.post('/trips/' + bookingData._id + '/rebook', {}).catch(console.error);
                                            }
                                        }}

                                    />
                                )}

                                {(view === 'DRIVER_ACCEPTED' || view === 'DRIVER_ON_THE_WAY' || view === 'DRIVER_EN_ROUTE_TO_PICKUP') && assignedDriver && (
                                    <RiderDriverAssigned
                                        driver={{
                                            name: assignedDriver.name,
                                            image: assignedDriver.profileImage,
                                            rating: assignedDriver.rating,
                                            tripsCount: assignedDriver.tripsCount,
                                            phone: assignedDriver.phone,
                                            vehicle: {
                                                model: assignedDriver.vehicle?.model,
                                                number: assignedDriver.vehicle?.number,
                                                color: assignedDriver.vehicle?.color,
                                                type: assignedDriver.vehicle?.type
                                            }
                                        }}
                                        otp={otp}
                                        eta={assignedDriver?.eta || '5 mins'}
                                        distance={assignedDriver?.distance || '2.4 km'}
                                        pickup={bookingData?.pickup?.address || bookingData?.pickup?.name || 'Pickup'}
                                        dropoff={bookingData?.dropoff?.address || bookingData?.dropoff?.name || 'Dropoff'}
                                        fare={bookingData?.fare || 0}
                                        rideDistance={bookingData?.distance}
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView('chat')}
                                        onCancel={(reason: string) => {
                                            api.post('/trips/' + bookingData?._id + '/cancel', { reason }).catch(console.error);
                                            setBookingData(null);
                                            setAssignedDriver(null);
                                            setView('IDLE');
                                        }}
                                        onShare={() => { /* Implement share logic if needed at parent level */ }}
                                    />
                                )}

                                {view === 'chat' && assignedDriver && (
                                    <ChatPanel
                                        driver={assignedDriver}
                                        onBack={() => setView('DRIVER_ACCEPTED')}
                                        onCall={() => setIsCallModalOpen(true)}
                                    />
                                )}

                                {view === 'DRIVER_ARRIVED' && (
                                    <DesktopDriverArrived
                                        driver={assignedDriver}
                                        otp={otp}
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView('chat')}
                                        onCancel={(reason: string) => {
                                            api.post('/trips/' + bookingData?._id + '/cancel', { reason }).catch(console.error);
                                            setBookingData(null);
                                            setAssignedDriver(null);
                                            setView('IDLE');
                                        }}
                                    />
                                )}

                                {view === 'RIDE_IN_PROGRESS' && assignedDriver && (
                                    <DesktopRideInProgress
                                        driver={assignedDriver}
                                        dropoff={typeof bookingData?.dropoff === 'object' ? bookingData.dropoff.name : (bookingData?.dropoff || 'Destination')}
                                        onCall={() => console.log('Call handled by component overlay')}
                                        onMessage={() => setView('chat')}
                                        onHelp={() => console.log('Safety Triggered')}
                                    />
                                )}

                                {view === 'ARRIVED' && (
                                    <DesktopPayment
                                        amount={'₹' + (bookingData?.fare || 0)}
                                        onPay={(method: string) => {
                                            api.post('/trips/' + bookingData?._id + '/pay', { amount: bookingData?.fare, method }).catch(console.error);
                                        }}
                                    />
                                )}

                                {view === 'PAYMENT_PENDING' && (
                                    <DesktopPaymentWaiting />
                                )}

                                {(view === 'COMPLETED' || view === 'PAYMENT_CONFIRMED') && (
                                    <DesktopRating
                                        onSubmit={(rating: number) => {
                                            api.post('/trips/' + bookingData?._id + '/rate', { rating }).catch(console.error);
                                            setView('IDLE');
                                        }}
                                    />
                                )}
                            </div>
                        </div>

                        <div
                            className='w-1 bg-slate-100 dark:bg-slate-800 hover:bg-blue-500 cursor-col-resize transition-colors z-20 flex items-center justify-center group'
                            onMouseDown={() => { isResizingRef.current = true; }}
                        >
                            <div className='h-8 w-1 bg-slate-300 dark:bg-slate-600 rounded-full group-hover:bg-white'></div>
                        </div>

                        <div className='flex-1 relative bg-slate-50 dark:bg-slate-950 min-w-[40%]'>
                            <MapContainer
                                startLocation={realLocation ? { lat: realLocation.lat, lng: realLocation.lng, name: 'Current Location' } : undefined}
                                pickup={
                                    bookingData?.pickup?.lat
                                        ? { lat: bookingData.pickup.lat, lng: bookingData.pickup.lng, name: bookingData.pickup.address || bookingData.pickup.name }
                                        : (bookingData?.pickup?.coords
                                            ? { ...bookingData.pickup.coords, name: bookingData.pickup.address }
                                            : (realLocation ? { lat: realLocation.lat, lng: realLocation.lng, name: 'Current Location' } : null))
                                }
                                dropoff={
                                    bookingData?.dropoff?.lat
                                        ? { lat: bookingData.dropoff.lat, lng: bookingData.dropoff.lng, name: bookingData.dropoff.address || bookingData.dropoff.name }
                                        : (bookingData?.dropoff?.coords
                                            ? { ...bookingData.dropoff.coords, name: bookingData.dropoff.address }
                                            : null)
                                }
                                nearbyDrivers={nearbyDriversList}
                                driverLocation={assignedDriver?.location}
                                riderLocation={realLocation}
                                routeStatus={mapStatus}
                                className='h-full w-full'
                                theme='rider'
                                accuracy={locAccuracy}
                            />
                        </div>
                    </div>

                    <TopPlaces onPlaceSelect={(p) => {
                        setSelectedDestination(p);
                        if (view !== 'booking' && view !== 'location_input' && view !== 'ROUTE_PREVIEW') {
                            setView('booking');
                        }
                    }} />
                    <TopServices onServiceSelect={(s) => {
                        if (s.type === 'hourly') setRideMode('hourly');
                        else if (s.type === 'outstation') setRideMode('outstation');
                        else if (s.type === 'night') setRideMode('safe');
                        else setRideMode('daily');
                        if (view !== 'booking' && view !== 'location_input') setView('booking');
                    }} />
                </div>
            </div>

            <div className='md:hidden'>
                {view === 'booking' && (
                    <>
                        <MobileHome
                            onWhereToClick={handleMobileWhereTo}
                            onModeSelect={handleMobileModeSelect}
                            onLocationSelect={handleMobileLocationSelect}
                            recentLocations={recentLocations}
                            currentLocation={realLocation?.name || 'Locating...'}
                            onToggleLocation={toggleLocationTracking}
                            isLocationEnabled={isLocationEnabled}
                        />
                        <BottomNav />
                    </>
                )}

                {view === 'hourly_setup' && <MobileHourly onBack={handleMobileBack} onBook={handleHourlyBook} />}
                {view === 'outstation_setup' && <MobileOutstation onBack={handleMobileBack} onBook={handleOutstationBook} />}
                {view === 'safe_intro' && <MobileSafe onBack={handleMobileBack} onProceed={handleSafeProceed} />}
                {view === 'location_input' && <MobileLocationSelection onBack={handleMobileBack} onFindDrivers={handleMobileFindDrivers} initialDestination={selectedDestination} />}

                {view === 'finding' && <MobileSearching onDriverMatched={() => { }} />}
                {view === 'driver' && <MobileDriverMatched onCancel={handleMobileDriverCancel} onCall={() => setIsCallModalOpen(true)} onMessage={() => setView('chat')} />}
                {view === 'chat' && assignedDriver && <ChatPanel driver={assignedDriver} onBack={() => setView('driver')} onCall={() => setIsCallModalOpen(true)} />}
                {view === 'payment' && <MobilePayment amount='220' onPaymentComplete={handleMobilePaymentComplete} />}
                {view === 'rating' && <MobileRating onSubmit={handleMobileRatingSubmit} />}

                <CallChoiceModal isOpen={isCallModalOpen} onClose={() => setIsCallModalOpen(false)} phoneNumber={assignedDriver?.phoneNumber || ''} />
                {view === 'driver' && (
                    <button onClick={handleMobileEndRide} className='fixed top-20 right-4 z-[200] bg-green-500 text-white text-[10px] px-2 py-1 rounded'>Sim End Ride</button>
                )}
            </div>
        </>
    );
}

RiderDashboard.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout showBottomNav={false}>{page}</RiderLayout>;
};
