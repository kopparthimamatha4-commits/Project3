import React, { useState } from 'react';
import MapView from '@/components/map/MapView';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { BookingPanel, Location, Driver } from '@/components/rider/booking/BookingPanel';
import { Menu } from 'lucide-react';
import { useTripSimulation } from '@/hooks/useTripSimulation';

export default function RiderDashboard() {
    // 1. Location State
    const [pickup, setPickup] = useState<Location | null>(null);
    const [dropoff, setDropoff] = useState<Location | null>(null);
    const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);

    // 2. Simulation Hook
    const {
        status,
        driverLocation,
        nearbyDrivers,
        eta,
        startBooking,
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
        startBooking();
    };

    const handleCancelTrip = () => {
        resetTrip();
        setPickup(null);
        setDropoff(null);
        setSelectedDriver(null);
    };

    const handleReset = () => {
        resetTrip();
        setPickup(null);
        setDropoff(null);
        setSelectedDriver(null);
    };

    return (
        <RiderLayout
            disableScroll={true}
            showMenuButton={true}
        >
            <div className="relative h-full w-full overflow-hidden">

                {/* Map Layer (Full Screen) */}
                <div className="absolute inset-0 z-0">
                    <MapView
                        lat={pickup?.lat || 17.3850}
                        lng={pickup?.lng || 78.4867}
                        zoom={13}
                        className="w-full h-full"
                        pickup={pickup}
                        dropoff={dropoff}
                        driverLocation={driverLocation}
                        nearbyDrivers={nearbyDrivers}
                        showSurge={status === 'idle'}
                        showTraffic={status === 'in_progress'}
                        routeStatus={status}
                    />
                    {/* Map Overlay Gradient */}
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white/80 to-transparent pointer-events-none hidden sm:block"></div>
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/80 to-transparent pointer-events-none sm:hidden"></div>
                </div>

                {/* Top Bar (Mobile Only - Overlay) */}
                <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center sm:hidden pointer-events-none">
                    <button className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-slate-700 pointer-events-auto">
                        <Menu size={20} />
                    </button>
                    {status !== 'idle' && (
                        <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm text-xs font-bold text-[#1A3A86] pointer-events-auto">
                            {status === 'assigned' ? 'DRIVER ASSIGNED' :
                                status === 'arriving' ? 'ARRIVING SOON' :
                                    status === 'in_progress' ? 'ON TRIP' : 'RIDE'}
                        </div>
                    )}
                </div>

                {/* Control Panel (Bottom Sheet on Mobile, Sidebar on Desktop) */}
                <div className={`
                    absolute z-20 bg-white transition-all duration-300 ease-in-out
                    sm:absolute sm:z-10 sm:top-0 sm:left-0 sm:bottom-0 sm:w-[400px] sm:h-full sm:rounded-none sm:border-r sm:border-slate-200 sm:shadow-none sm:max-h-full sm:right-auto
                    bottom-0 left-0 right-0 rounded-t-3xl shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] max-h-[85vh] overflow-y-auto
                    ${status === 'idle' ? 'h-auto' : 'h-auto'}
                `}>
                    {/* Mobile Handle */}
                    <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
                        <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
                    </div>

                    {/* Booking Panel - Handles all states internally based on props */}
                    <BookingPanel
                        onLocationSelect={handleLocationSelect}
                        onDriverSelect={handleDriverSelect}
                        onConfirmBooking={handleConfirmBooking}
                        currentLocation={{ lat: 17.3850, lng: 78.4867 }} // Hyderabad Center
                        tripStatus={status}
                        tripEta={eta}
                        assignedDriver={selectedDriver}
                        onCancelTrip={handleCancelTrip}
                        onReset={handleReset}
                    />
                </div>

            </div>
        </RiderLayout>
    );
}
