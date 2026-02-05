<<<<<<< HEAD
import React, { useMemo } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the map component to avoid SSR issues with Leaflet
const InteractiveMap = dynamic(
    () => import('./InteractiveMap'),
    {
        loading: () => (
            <div className="w-full h-full bg-slate-100 flex items-center justify-center animate-pulse">
                <div className="text-slate-400 font-medium">Loading Map...</div>
            </div>
        ),
        ssr: false
    }
);

interface MapViewProps {
    lat: number;
    lng: number;
    zoom?: number;
    className?: string;
    pickup?: { lat: number; lng: number; name?: string } | null;
    dropoff?: { lat: number; lng: number; name?: string } | null;
    driverLocation?: { lat: number; lng: number } | null;
    showSurge?: boolean;
    showTraffic?: boolean;
    routeStatus?: 'idle' | 'searching' | 'driver_found' | 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'completed';
    nearbyDrivers?: { lat: number; lng: number }[];
    routePolyline?: [number, number][];
}

const MapView: React.FC<MapViewProps> = ({
    lat,
    lng,
    zoom = 13,
    className = '',
    pickup,
    dropoff,
    driverLocation,
    showSurge = true,
    showTraffic = false,
    routeStatus = 'idle',
    nearbyDrivers,
    routePolyline
}) => {
    // Default to Hyderabad if 0,0 provided
    const center: [number, number] = useMemo(() => {
        return [lat || 17.3850, lng || 78.4867];
    }, [lat, lng]);

    return (
        <div className={`w-full h-full relative ${className}`}>
            <InteractiveMap
                center={center}
                zoom={zoom}
                pickup={pickup}
                dropoff={dropoff}
                driverLocation={driverLocation}
                showSurge={showSurge}
                showTraffic={showTraffic}
                routeStatus={routeStatus}
                nearbyDrivers={nearbyDrivers}
                routePolyline={routePolyline}
            />

            {/* Side Interactions */}
            <div className="absolute top-4 right-4 flex flex-col gap-3 z-[400]">
                <button
                    className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-slate-600 hover:text-[#1A3A86] transition-colors"
                    title="Re-center"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                </button>
                <button
                    className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-slate-600 hover:text-[#1A3A86] transition-colors"
                    title="Layers"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2" />
                        <polyline points="2 17 12 22 22 17" />
                        <polyline points="2 12 12 17 22 12" />
                    </svg>
                </button>
                <button
                    className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-slate-600 hover:text-[#1A3A86] transition-colors"
                    title="Current Location"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="3 11 22 2 13 21 11 13 3 11" />
                    </svg>
                </button>
            </div>

            {/* Overlay Gradient for "Minimalist" look */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white/80 to-transparent pointer-events-none z-[400]"></div>
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/80 to-transparent pointer-events-none z-[400]"></div>
        </div>
    );
};

export default MapView;
=======
import React from 'react';

export const MapView: React.FC = () => {
    return (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
            Map View Placeholder
        </div>
    );
};
>>>>>>> origin/feature/all-ui-updates
