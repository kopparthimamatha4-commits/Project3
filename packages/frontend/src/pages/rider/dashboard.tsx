import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { OnboardingStatusCard } from '@/components/rider/dashboard/OnboardingStatusCard';
import { MapContainer } from '@/components/map/MapContainer';
import { TopPlaces } from '@/components/rider/home/TopPlaces';
import { TopServices } from '@/components/rider/home/TopServices';
import { DesktopBookingFlow, DesktopSearching, DesktopDriverMatched, DesktopDriverArrived, DesktopRideInProgress, DesktopPayment, DesktopPaymentWaiting, DesktopRating } from '@/components/rider/home/DesktopComponents';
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

const MOCK_COORDS: Record<string, { lat: number; lng: number }> = {
    'Inorbit Mall': { lat: 17.4330, lng: 78.3894 }, // Madhapur
    'Apollo Hospital': { lat: 17.4150, lng: 78.4116 }, // Jubilee Hills (Approx)
    'Gachibowli Stadium': { lat: 17.4436, lng: 78.3619 }, // Gachibowli
    'Ikea Hyderabad': { lat: 17.4375, lng: 78.3734 }, // Raidurg
    'Raidurg Metro Station': { lat: 17.4367, lng: 78.3813 },
    'Charminar': { lat: 17.3616, lng: 78.4747 },
    'Secunderabad': { lat: 17.4399, lng: 78.5025 },
    'Cyber Towers': { lat: 17.4504, lng: 78.3807 },
    'Home': { lat: 17.4062, lng: 78.4691 },
    'Office': { lat: 17.4435, lng: 78.3772 },
    'Current Location': { lat: 17.3850, lng: 78.4867 },
};

const getCoords = (name: string) => {
    if (!name) return null;
    const keys = Object.keys(MOCK_COORDS);
    const match = keys.find(k => name.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(name.toLowerCase()));
    if (match) return MOCK_COORDS[match];

    // Fallback: Return null if no match found to avoid random jumps 
    // or return a default center if strictly needed, but null is safer for "not found"
    // For now we default to Hyderabad center to prevent crashes, but ideally we show "Location not found"
    return { lat: 17.3850, lng: 78.4867 };
};

export default function RiderDashboard() {
    const router = useRouter();
    const { user } = useAuth();

    const containerRef = useRef<HTMLDivElement>(null);
    const isResizingRef = useRef(false);
    const [leftPanelWidth, setLeftPanelWidth] = useState(40); // Initial percent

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
        const token = localStorage.getItem('token');
        if (!token) {
            router.replace('/login');
            return;
        }

        if (user) {
            if (user.role === 'driver') {
                router.replace('/driver/dashboard');
                return;
            }

            // Sync System State
            api.get('/trips/state/' + user.id).then(res => {
                if (res.ride) {
                    setBookingData(res.ride);
                    setView(res.status);
                    if (res.ride.driver) {
                        setAssignedDriver(res.ride.driver);
                        setOtp(res.ride.otp);
                    }
                    socketService.joinRoom(res.ride._id);
                } else {
                    setView('IDLE');
                }
            }).catch(err => console.error('Failed to sync state', err));

            if (user.role === 'rider') {
                api.get('/rider/profile').then(res => {
                    if (res.success) {
                        setRiderProfile(res.data);
                        if (res.data.savedPlaces) setSavedPlaces(res.data.savedPlaces);
                    }
                }).catch(err => console.error('Failed to fetch rider profile', err));
            }
        }
    }, [user, router]);

    const recentLocations = [
        { name: 'Inorbit Mall', address: 'Madhapur', lat: 17.4483, lng: 78.3915 },
        { name: 'Apollo Hospital', address: 'Film Nagar', lat: 17.4123, lng: 78.4382 }
    ];

    const mapStatus = useMemo(() => {
        if (view === 'location_input') return 'location_input';
        if (view === 'IDLE' || view === 'ROUTE_PREVIEW') {
            if (desktopPhase === 'confirm') return 'fare_confirm';
            return bookingData?.dropoff ? 'preview' : 'idle';
        }
        if (view === 'FINDING_DRIVER') return 'finding';
        if (view === 'DRIVER_ACCEPTED') return 'driver_accepted';
        if (view === 'DRIVER_ARRIVED') return 'driver_arrived';
        if (view === 'RIDE_IN_PROGRESS') return 'ride_in_progress';
        if (view === 'ARRIVED' || view === 'PAYMENT_PENDING') return 'payment_pending';
        if (view === 'COMPLETED') return 'completed';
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
        const pickupCoords = data.pickup === 'Current Location' && realLocation
            ? { lat: realLocation.lat, lng: realLocation.lng }
            : getCoords(data.pickup);
        const dropoffCoords = getCoords(data.dropoff);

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
            const pCoords = pickup === 'Current Location' && realLocation
                ? { lat: realLocation.lat, lng: realLocation.lng }
                : getCoords(pickup);
            const dCoords = getCoords(dropoff);

            setBookingData({
                pickup: { address: pickup, coords: pCoords },
                dropoff: { address: dropoff, coords: dCoords }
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

    useEffect(() => {
        const socket = socketService.connect();
        if (!socket) return;

        socket.on('DRIVER_ACCEPTED', (data: any) => {
            setAssignedDriver(data.driver);
            setBookingData(data.ride);
            setOtp(data.ride.otp);
            setView('DRIVER_ACCEPTED');
        });

        socket.on('DRIVER_ARRIVED', () => setView('DRIVER_ARRIVED'));
        socket.on('RIDE_STARTED', () => setView('RIDE_IN_PROGRESS'));
        socket.on('RIDE_ARRIVED', () => setView('ARRIVED'));
        socket.on('WAITING_FOR_DRIVER_CONFIRMATION', () => setView('PAYMENT_PENDING'));
        socket.on('RIDE_COMPLETED', () => setView('COMPLETED'));
        socket.on('RIDE_CANCELLED', () => {
            setBookingData(null);
            setView('IDLE');
        });

        socket.on('DRIVER_LOCATION_UPDATE', (loc: any) => {
            if (assignedDriver) {
                setAssignedDriver((prev: any) => prev ? ({ ...prev, location: loc }) : prev);
            }
        });

        socket.on('connect', () => {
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
                                {(view === 'IDLE' || view === 'location_input' || view === 'ROUTE_PREVIEW') && (
                                    <div className='flex-1'>
                                        <DesktopBookingFlow
                                            onFindDrivers={handleMobileFindDrivers}
                                            destFromParent={selectedDestination}
                                            currentLocationName={realLocation?.name}
                                            onLocationChange={handleDesktopLocationChange}
                                            onPhaseChange={handleDesktopPhaseChange}
                                            estimate={estimate}
                                            fares={fares}
                                        />
                                    </div>
                                )}

                                {view === 'FINDING_DRIVER' && (
                                    <DesktopSearching
                                        initialFare={bookingData?.fare || 0}
                                        onCancel={() => {
                                            api.post('/trips/' + bookingData?._id + '/cancel', {}).catch(console.error);
                                            setBookingData(null);
                                            setView('IDLE');
                                        }}
                                    />
                                )}

                                {(view === 'DRIVER_ACCEPTED' || view === 'DRIVER_EN_ROUTE_TO_PICKUP' || view === 'chat') && assignedDriver && (
                                    <DesktopDriverMatched
                                        driver={assignedDriver}
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView(view === 'chat' ? 'DRIVER_ACCEPTED' : 'chat')}
                                        onCancel={() => {
                                            api.post('/trips/' + bookingData?._id + '/cancel', {}).catch(console.error);
                                        }}
                                    />
                                )}

                                {view === 'DRIVER_ARRIVED' && (
                                    <DesktopDriverArrived
                                        otp={otp}
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView('chat')}
                                        onCancel={() => {
                                            api.post('/trips/' + bookingData?._id + '/cancel', {}).catch(console.error);
                                        }}
                                    />
                                )}

                                {view === 'RIDE_IN_PROGRESS' && assignedDriver && (
                                    <DesktopRideInProgress
                                        driver={assignedDriver}
                                        dropoff={typeof bookingData?.dropoff === 'object' ? bookingData.dropoff.name : (bookingData?.dropoff || 'Destination')}
                                        onCall={() => setIsCallModalOpen(true)}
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

                                {view === 'COMPLETED' && (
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
                                routeStatus={mapStatus}
                                className='h-full w-full'
                                theme='rider'
                                accuracy={locAccuracy}
                            />
                        </div>
                    </div>

                    <TopPlaces onPlaceSelect={setSelectedDestination} />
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
