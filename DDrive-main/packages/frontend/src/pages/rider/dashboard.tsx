import React, { useState, useMemo, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { RealMapCard } from '@/components/rider/home/RealMapCard';
import BookingPanel from '@/components/rider/booking/BookingPanel';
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

export default function RiderDashboard() {
    const router = useRouter();
    // Extended view state to support new mobile steps
    const [view, setView] = useState<'booking' | 'location_input' | 'finding' | 'driver' | 'chat' | 'payment' | 'rating' | 'hourly_setup' | 'outstation_setup' | 'safe_intro'>('booking');
    const [rideMode, setRideMode] = useState<'daily' | 'hourly' | 'outstation' | 'safe'>('daily');

    const [bookingData, setBookingData] = useState<any>(null);
    const [assignedDriver, setAssignedDriver] = useState<any>(null);
    const [otp, setOtp] = useState<string>('');
    const [isCallModalOpen, setIsCallModalOpen] = useState(false);

    // State to pass destination from Top Places to BookingPanel
    const [selectedDestination, setSelectedDestination] = useState<any>(null);

    const savedPlaces = [
        { id: '1', name: 'Home', address: 'Jubilee Hills' },
        { id: '2', name: 'Office', address: 'Hitech City' },
    ];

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

    const handleMobileFindDrivers = (data: any) => {
        setBookingData(data);
        setView('finding');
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

    const handleMobileDriverCancel = () => setView('booking');
    const handleMobileEndRide = () => setView('payment');
    const handleMobilePaymentComplete = () => setView('rating');
    const handleMobileRatingSubmit = () => setView('booking');

    // Simulate finding a driver
    useEffect(() => {
        if (view === 'finding') {
            const timer = setTimeout(() => {
                const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
                setOtp(randomOtp);
                setAssignedDriver({
                    id: 'd_123',
                    name: 'Rajesh Kumar',
                    rating: 4.8,
                    carModel: 'Toyota Etios',
                    plateNumber: 'TS09 EA 4521',
                    phoneNumber: '+919876543210',
                    type: 'mini',
                    image: 'https://randomuser.me/api/portraits/men/32.jpg',
                    lat: 17.390,
                    lng: 78.490
                });
                setView('driver');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [view]);

    // Drivers for map
    const drivers = useMemo(() => {
        return [
            { id: 'd1', lat: 17.387, lng: 78.488, type: 'pool' },
            { id: 'd2', lat: 17.383, lng: 78.485, type: 'go' },
        ];
    }, []);

    return (
        <>
            {/* DESKTOP VIEW (Hidden on Mobile) */}
            <div className="hidden md:block max-w-[1600px] mx-auto p-6 h-[calc(100vh-64px)] overflow-y-auto">
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden min-h-full flex flex-col">
                    <div className="flex-1 grid grid-cols-5 border-b border-slate-100 dark:border-slate-800 min-h-[450px]">
                        <div className="col-span-2 p-6 flex flex-col justify-center border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 z-10 w-full">
                            <div className="max-w-md w-full mx-auto">
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Where to?</h1>
                                <p className="text-slate-500 mb-6 text-sm">Request a ride, hop in, and go.</p>
                                <BookingPanel
                                    onFindDrivers={(data) => { setBookingData(data); setView('finding'); }}
                                    destFromParent={selectedDestination}
                                />
                            </div>
                        </div>
                        <div className="col-span-3 relative bg-slate-50 dark:bg-slate-950">
                            <RealMapCard
                                pickup={bookingData?.pickup?.coords}
                                dropoff={bookingData?.dropoff?.coords}
                                drivers={drivers}
                                assignedDriver={assignedDriver}
                            />
                        </div>
                    </div>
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
