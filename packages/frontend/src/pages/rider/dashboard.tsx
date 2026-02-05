import React, { useState, useMemo, useEffect, useRef } from 'react';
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
import { useCurrentLocation } from '@/hooks/useCurrentLocation';

export default function RiderDashboard() {
    const router = useRouter();
    const { user } = useAuth();

    const containerRef = useRef<HTMLDivElement>(null);
    const isResizingRef = useRef(false);
    const [leftPanelWidth, setLeftPanelWidth] = useState(40); // Initial percent

    // Onboarding State (Mocked for UI Demo)
    const [isOnboardingCompleted, setIsOnboardingCompleted] = useState(false);
    const [onboardingStep, setOnboardingStep] = useState(1);

    // Extended view state to support new mobile steps
    const [view, setView] = useState<'booking' | 'location_input' | 'finding' | 'driver' | 'driver_arrived' | 'ride_in_progress' | 'chat' | 'payment' | 'waiting_payment' | 'rating' | 'hourly_setup' | 'outstation_setup' | 'safe_intro'>('booking');
    const [rideMode, setRideMode] = useState<'daily' | 'hourly' | 'outstation' | 'safe'>('daily');

    const [bookingData, setBookingData] = useState<any>(null);
    const [assignedDriver, setAssignedDriver] = useState<any>(null);
    const [otp, setOtp] = useState<string>('');
    const [isCallModalOpen, setIsCallModalOpen] = useState(false);

    // Location Hook
    const { location: realLocation, isEnabled: isLocationEnabled, toggleLocation: toggleLocationTracking } = useCurrentLocation();

    // State to pass destination from Top Places to BookingPanel
    const [selectedDestination, setSelectedDestination] = useState<any>(null);

    // Real Data
    const [riderProfile, setRiderProfile] = useState<any>(null);
    const [savedPlaces, setSavedPlaces] = useState<any[]>([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.replace('/login');
            return;
        }

        if (user?.id) {
            api.get('/rider/profile').then(res => {
                if (res.success) {
                    setRiderProfile(res.data);
                    if (res.data.savedPlaces) setSavedPlaces(res.data.savedPlaces);
                }
            }).catch(err => console.error(err));
        }
    }, [user]);

    const recentLocations = [
        { name: 'Inorbit Mall', address: 'Madhapur', lat: 17.4483, lng: 78.3915 },
        { name: 'Apollo Hospital', address: 'Film Nagar', lat: 17.4123, lng: 78.4382 }
    ];

    const handleMobileWhereTo = () => {
        setRideMode('daily'); // Default to daily on simple search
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
        if (mode === 'daily') setView('booking'); // Already there, but safe
        if (mode === 'hourly') setView('hourly_setup');
        if (mode === 'outstation') setView('outstation_setup');
        if (mode === 'safe') setView('safe_intro');
    };

    const handleMobileBack = () => setView('booking');

    const handleMobileFindDrivers = async (data: any) => {
        // Immediate transition for UI responsiveness
        setView('finding');

        try {
            const res = await api.post('/bookings/create', {
                ...data,
                userId: user?.id || 'demo-user'
            });
            if (res.success) {
                setBookingData(res.booking);
            } else {
                // Fallback for demo/testing if API fails logic
                console.warn("API returned false success, using mock");
                setBookingData({ id: 'mock-id-' + Date.now(), ...data });
            }
        } catch (err) {
            console.error("Booking API failed, using mock data for demo", err);
            // Fallback for demo so user sees the screen
            setBookingData({ id: 'mock-id-' + Date.now(), ...data });
        }
    };

    // New Handlers
    const handleHourlyBook = (pkg: string, vehicle: string) => {
        setBookingData({ type: 'hourly', package: pkg, vehicle });
        setView('finding');
    };

    const handleOutstationBook = (details: any) => {
        setBookingData({ type: 'outstation', ...details });
        setView('finding');
    };

    const handleSafeProceed = () => {
        // Safe mode flow continues to location input but with safe mode context
        setView('location_input');
    };

    const handleMobileDriverCancel = async () => {
        if (bookingData?.id && !bookingData.id.toString().startsWith('mock')) {
            await api.post(`/bookings/${bookingData.id}/cancel`, {});
        }
        setView('booking');
    };

    const handleMobileEndRide = async () => {
        if (bookingData?.id && !bookingData.id.toString().startsWith('mock')) {
            await api.post(`/bookings/${bookingData.id}/complete`, {});
        }
        setView('payment');
    };

    const handleMobilePaymentComplete = () => setView('rating');
    const handleMobileRatingSubmit = () => setView('booking');

    // Poll for driver assignment
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (view === 'finding' && bookingData?.id) {
            // If it's a mock booking, simulate a match after 3 seconds for demo
            if (bookingData.id.toString().startsWith('mock')) {
                interval = setTimeout(() => {
                    setAssignedDriver({
                        name: "Raju",
                        image: "https://randomuser.me/api/portraits/men/32.jpg",
                        rating: 4.8,
                        carModel: "Honda City",
                        plateNumber: "TS09 AB 1234",
                        phoneNumber: "9876543210"
                    });
                    setOtp("4821");
                    setView('driver');
                }, 6000) as unknown as NodeJS.Timeout;
                return () => clearTimeout(interval);
            }

            interval = setInterval(async () => {
                try {
                    const res = await api.get(`/bookings/${bookingData.id}/status`);
                    if (res) {
                        if (res.status === 'assigned' && res.driver) {
                            setAssignedDriver(res.driver);
                            setOtp(res.otp || '1234');
                            setView('driver');
                            clearInterval(interval);
                        } else if (res.status === 'cancelled') {
                            setView('booking');
                            clearInterval(interval);
                        }
                    }
                } catch (e) {
                    console.error("Polling error", e);
                }
            }, 3000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [view, bookingData]);

    // Simulated Arrived & In-Progress Logic (Demo Only)
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (view === 'driver') {
            timer = setTimeout(() => {
                setView('driver_arrived');
            }, 4000);
        } else if (view === 'driver_arrived') {
            timer = setTimeout(() => {
                setView('ride_in_progress');
            }, 5000);
        } else if (view === 'ride_in_progress') {
            timer = setTimeout(() => {
                setView('payment');
            }, 6000);
        } else if (view === 'waiting_payment') {
            timer = setTimeout(() => {
                setView('rating');
            }, 4000);
        }
        return () => clearTimeout(timer);
    }, [view]);

    // Drivers for map
    const drivers = useMemo(() => {
        return [
            { id: 'd1', lat: 17.387, lng: 78.488, type: 'pool' },
            { id: 'd2', lat: 17.383, lng: 78.485, type: 'go' },
        ];
    }, []);

    // Default or Real Location
    const startLoc = realLocation ? { lat: realLocation.lat, lng: realLocation.lng, name: realLocation.name } : { lat: 17.3850, lng: 78.4867, name: 'Charminar, Hyderabad' };

    return (
        <>
            {/* DESKTOP VIEW (Hidden on Mobile) */}
            <div
                className="hidden md:block max-w-[1600px] mx-auto p-6 h-[calc(100vh-64px)] overflow-y-auto"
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
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden min-h-full flex flex-col"
                >
                    {/* Onboarding Status Card */}
                    <OnboardingStatusCard
                        currentStep={onboardingStep}
                        isOnboardingCompleted={isOnboardingCompleted}
                        onAction={() => router.push('/rider/onboarding')}
                    />

                    {/* SPLIT PANE CONTAINER */}
                    <div className="flex-1 flex overflow-hidden min-h-[450px]">
                        {/* LEFT PANEL: Booking Flow */}
                        <div
                            className="flex flex-col border-r border-slate-100 dark:border-slate-800 bg-blue-50/30 dark:bg-slate-900 z-10 relative overflow-hidden"
                            style={{ width: `${leftPanelWidth}%`, minWidth: '320px' }}
                        >
                            {/* Background Blobs for specific styling */}
                            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -ml-24 -mt-24 pointer-events-none"></div>
                            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl -mr-12 -mb-12 pointer-events-none"></div>

                            <div className="w-full h-full flex flex-col relative z-10 p-6 overflow-y-auto left-panel-scroll">
                                {(view === 'booking' || view === 'location_input') && (
                                    <>
                                        <div className="flex-1">
                                            <DesktopBookingFlow
                                                onFindDrivers={handleMobileFindDrivers}
                                                destFromParent={selectedDestination}
                                                currentLocationName={realLocation?.name}
                                            />
                                        </div>
                                    </>
                                )}

                                {view === 'finding' && (
                                    <DesktopSearching onCancel={() => {
                                        setBookingData(null);
                                        setView('booking');
                                    }} />
                                )}

                                {(view === 'driver' || view === 'chat') && assignedDriver && (
                                    <DesktopDriverMatched
                                        driver={assignedDriver}
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView(view === 'chat' ? 'driver' : 'chat')}
                                        onCancel={() => setView('booking')}
                                    />
                                )}

                                {view === 'driver_arrived' && (
                                    <DesktopDriverArrived
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView('chat')} // Or separate chat view
                                        onCancel={() => setView('booking')}
                                    />
                                )}

                                {view === 'ride_in_progress' && assignedDriver && (
                                    <DesktopRideInProgress
                                        driver={assignedDriver}
                                        dropoff={bookingData?.dropoff || "Destination"}
                                        onCall={() => setIsCallModalOpen(true)}
                                        onMessage={() => setView('chat')}
                                        onHelp={() => console.log('Safety Triggered')}
                                    />
                                )}

                                {view === 'payment' && (
                                    <DesktopPayment
                                        amount="₹245"
                                        onPay={() => {
                                            setView('waiting_payment');
                                        }}
                                    />
                                )}

                                {view === 'waiting_payment' && (
                                    <DesktopPaymentWaiting />
                                )}

                                {view === 'rating' && (
                                    <DesktopRating
                                        onSubmit={() => {
                                            setView('booking');
                                        }}
                                    />
                                )}
                            </div>
                        </div>

                        {/* DRAGGER (Divider) */}
                        <div
                            className="w-1 bg-slate-100 dark:bg-slate-800 hover:bg-blue-500 cursor-col-resize transition-colors z-20 flex items-center justify-center group"
                            onMouseDown={() => { isResizingRef.current = true; }}
                        >
                            <div className="h-8 w-1 bg-slate-300 dark:bg-slate-600 rounded-full group-hover:bg-white"></div>
                        </div>

                        {/* RIGHT PANEL: Map */}
                        <div className="flex-1 relative bg-slate-50 dark:bg-slate-950 min-w-[40%]">
                            <MapContainer
                                startLocation={startLoc}
                                pickup={bookingData?.pickup?.coords}
                                dropoff={bookingData?.dropoff?.coords}
                                nearbyDrivers={[]}
                                routeStatus={view === 'driver' ? 'driver_found' : view === 'finding' ? 'searching' : 'idle'}
                                className="h-full w-full"
                                theme="rider"
                            />
                        </div>
                    </div>

                    {/* Top Places Section - Row 4 */}
                    <TopPlaces
                        onPlaceSelect={(place) => {
                            setSelectedDestination(place);
                        }}
                    />

                    {/* Services Section - Row 5 */}
                    <TopServices
                        onServiceSelect={(service) => {
                            if (service.type === 'hourly') {
                                setRideMode('hourly');
                            } else if (service.type === 'outstation') {
                                setRideMode('outstation');
                            } else if (service.type === 'night') {
                                setRideMode('safe');
                            } else {
                                setRideMode('daily');
                            }

                            // Ensure we reset to booking view if not already there
                            if (view !== 'booking' && view !== 'location_input') {
                                setView('booking');
                            }

                            // Scroll left panel to top to show changes
                            const leftPanel = document.querySelector('.left-panel-scroll');
                            if (leftPanel) leftPanel.scrollTop = 0;
                        }}
                    />
                </div>
            </div>

            {/* MOBILE VIEW (Visible Only on Mobile) */}
            <div className="md:hidden">
                {view === 'booking' && (
                    <>
                        <MobileHome
                            onWhereToClick={handleMobileWhereTo}
                            onModeSelect={handleMobileModeSelect}
                            onLocationSelect={handleMobileLocationSelect}
                            recentLocations={recentLocations}
                            currentLocation={realLocation?.name || "Locating..."}
                            onToggleLocation={toggleLocationTracking}
                            isLocationEnabled={isLocationEnabled}
                        />
                        <BottomNav />
                    </>
                )}

                {view === 'hourly_setup' && (
                    <MobileHourly
                        onBack={handleMobileBack}
                        onBook={handleHourlyBook}
                    />
                )}

                {view === 'outstation_setup' && (
                    <MobileOutstation
                        onBack={handleMobileBack}
                        onBook={handleOutstationBook}
                    />
                )}

                {view === 'safe_intro' && (
                    <MobileSafe
                        onBack={handleMobileBack}
                        onProceed={handleSafeProceed}
                    />
                )}

                {view === 'location_input' && (
                    <MobileLocationSelection
                        onBack={handleMobileBack}
                        onFindDrivers={handleMobileFindDrivers}
                        initialDestination={selectedDestination}
                    />
                )}

                {view === 'finding' && (
                    <MobileSearching
                        onDriverMatched={() => { }} // Handled by useEffect
                    />
                )}

                {view === 'driver' && (
                    <MobileDriverMatched
                        onCancel={handleMobileDriverCancel}
                        onCall={() => setIsCallModalOpen(true)}
                        onMessage={() => setView('chat')}
                    />
                )}

                {view === 'chat' && assignedDriver && (
                    <ChatPanel driver={assignedDriver} onBack={() => setView('driver')} onCall={() => setIsCallModalOpen(true)} />
                )}

                {view === 'payment' && (
                    <MobilePayment
                        amount="220"
                        onPaymentComplete={handleMobilePaymentComplete}
                    />
                )}

                {view === 'rating' && (
                    <MobileRating
                        onSubmit={handleMobileRatingSubmit}
                    />
                )}

                {/* Modals */}
                <CallChoiceModal
                    isOpen={isCallModalOpen}
                    onClose={() => setIsCallModalOpen(false)}
                    phoneNumber={assignedDriver?.phoneNumber || ''}
                />

                {/* TEMP: Debug Sim Button for Ride Completion */}
                {view === 'driver' && (
                    <button
                        onClick={handleMobileEndRide}
                        className="fixed top-20 right-4 z-[200] bg-green-500 text-white text-[10px] px-2 py-1 rounded"
                    >
                        Sim End Ride
                    </button>
                )}
            </div>
        </>
    );
}

RiderDashboard.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout showBottomNav={false}>{page}</RiderLayout>;
};
