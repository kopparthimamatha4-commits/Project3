import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import MapView from '@/components/map/MapView';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { BookingPanel, Location, Driver, RideType } from '@/components/rider/booking/BookingPanel';
import { RiderHome } from '@/components/rider/home/RiderHome';
import { useTripSimulation } from '@/hooks/useTripSimulation';
import { Menu } from 'lucide-react';

export default function RiderDashboard() {
    const router = useRouter();
    // HMR Trigger
    // View mode state to toggle between Home and Booking flow
    const [viewMode, setViewMode] = useState<'HOME' | 'BOOKING'>('HOME');

    useEffect(() => {
        if (router.query.mode === 'booking') {
            setViewMode('BOOKING');
        }
    }, [router.query]);

    const [sidebarOpen, setSidebarOpen] = useState(false);

    // 1. Location State
    const [pickup, setPickup] = useState<Location | null>(null);
    const [dropoff, setDropoff] = useState<Location | null>(null);
    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
    const [selectedRideType, setSelectedRideType] = useState<RideType>('normal');

    // 2. Simulation Hook
    const {
        status,
        driverLocation,
        nearbyDrivers,
        eta,
        startBooking,
        confirmDriver,
        startRide,
        endRide,
        resetTrip
    } = useTripSimulation({
        pickup: pickup ? { lat: pickup.lat, lng: pickup.lng } : null,
        dropoff: dropoff ? { lat: dropoff.lat, lng: dropoff.lng } : null
    });

    // 3. Handlers
    const handleLocationSelect = (p: Location, d: Location) => {
        setPickup(p);
        setDropoff(d);
    };

    const handleDriverSelect = (driver: Driver) => {
        setSelectedDriver(driver);
    };

    const handleConfirmBooking = () => {
        // Step 1: Searching
        startBooking();
    };

    const handleConfirmDriver = () => {
        // Step 2: Driver Found -> Arriving
        confirmDriver();
    }

    // Step 3: Arrived -> Start Ride (OTP)
    const handleStartRide = () => {
        startRide();
    }

    const handleCancelTrip = () => {
        resetTrip();
        setPickup(null);
        setDropoff(null);
        setSelectedDriver(null);
        // Optional: stay in booking mode or go home?
        // Usually stay in booking mode to book another
    };

    const handleReset = () => {
        resetTrip();
        setPickup(null);
        setDropoff(null);
        setSelectedDriver(null);
        setViewMode('HOME'); // Go home on full reset/completion
    };

    return (
        <RiderLayout
            disableScroll={viewMode === 'BOOKING'}
            showMenuButton={true} // Enabled global menu/collapse toggle
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        >
            {viewMode === 'HOME' ? (
                <RiderHome
                    onMenuClick={() => setSidebarOpen(true)}
                    onProfileClick={() => router.push('/rider/profile')}
                    onActionClick={(action) => {
                        console.log('Action:', action);
                        setSelectedRideType(action as RideType);
                        setViewMode('BOOKING');
                    }}
                    currentLocation="Hi-Tech City, Hyderabad"
                    onLocationClick={() => setViewMode('BOOKING')}
                    onPlaceSelect={(place) => {
                        handleLocationSelect({
                            name: 'Current Location',
                            address: 'Your Location',
                            lat: 17.3850,
                            lng: 78.4867
                        }, {
                            name: place.name,
                            address: place.address,
                            lat: place.lat,
                            lng: place.lng
                        });
                        setViewMode('BOOKING');
                    }}
                />
            ) : (
                <div className="relative h-full w-full bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">

                    {/* Left Panel: Booking & Trip Details */}
                    <div className={`
                        relative z-20 h-full transition-all duration-300 shadow-xl border-r border-slate-200 dark:border-slate-800
                        ${status === 'idle' ? 'w-full' : 'w-full lg:w-[450px] shrink-0'}
                    `}>
                        <BookingPanel
                            onLocationSelect={handleLocationSelect}
                            onDriverSelect={handleDriverSelect}
                            onConfirmBooking={handleConfirmBooking}
                            onDriverConfirmed={handleConfirmDriver}
                            onRideStart={handleStartRide}
                            currentLocation={{ lat: 17.3850, lng: 78.4867 }}
                            tripStatus={status}
                            tripEta={eta}
                            assignedDriver={selectedDriver}
                            onCancelTrip={handleCancelTrip}
                            onReset={handleReset}
                            onClose={() => setViewMode('HOME')}
                            initialRideType={selectedRideType}
                            initialPickup={pickup}
                            initialDropoff={dropoff}
                            onEndRide={endRide}
                        />
                    </div>

                    {/* Right Panel: Map View (Hidden on mobile when idle/initial, visible on desktop or when active) */}
                    <div className={`
                        absolute inset-0 z-0 lg:relative lg:flex-1 bg-slate-200 dark:bg-slate-900
                        ${status === 'idle' ? 'hidden' : 'block'}
                    `}>
                        <MapView
                            lat={pickup?.lat || 17.3850}
                            lng={pickup?.lng || 78.4867}
                            zoom={14}
                            className="w-full h-full"
                            pickup={pickup}
                            dropoff={dropoff}
                            driverLocation={driverLocation}
                            nearbyDrivers={nearbyDrivers}
                            showSurge={status === 'searching'}
                            showTraffic={status === 'in_progress'}
                            routeStatus={status}
                        />
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
