import React from 'react';
import dynamic from 'next/dynamic';
import { MapRouteStatus } from './InteractiveMap';

const InteractiveMap = dynamic(() => import('./InteractiveMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-50 animate-pulse" />
});

// Update MapContainerProps to pass through to InteractiveMap
interface MapContainerProps {
    startLocation?: { lat: number; lng: number; name?: string };
    pickup?: { lat: number; lng: number; name?: string } | null;
    dropoff?: { lat: number; lng: number; name?: string } | null;
    driverLocation?: { lat: number; lng: number; name?: string } | null;
    routeStatus?: MapRouteStatus;
    className?: string;
    showZoomControls?: boolean;
    nearbyDrivers?: { lat: number; lng: number }[];
    theme?: 'driver' | 'rider';
    accuracy?: number | null;
}

export const MapContainer: React.FC<MapContainerProps> = ({
    startLocation,
    pickup,
    dropoff,
    routeStatus,
    className,
    showZoomControls = false,
    nearbyDrivers = [],
    theme = 'driver',
    driverLocation,
    accuracy
}) => {
    // Default to Pickup, then Dropoff, then Hyderabad
    const center: [number, number] = startLocation
        ? [startLocation.lat, startLocation.lng]
        : pickup
            ? [pickup.lat, pickup.lng]
            : dropoff
                ? [dropoff.lat, dropoff.lng]
                : [17.3850, 78.4867];

    return (
        <div className={className}>
            <InteractiveMap
                center={center}
                zoom={18}
                pickup={pickup}
                dropoff={dropoff}
                driverLocation={driverLocation}
                routeStatus={routeStatus}
                showSurge={false}
                nearbyDrivers={nearbyDrivers}
                theme={theme}
                accuracy={accuracy}
            />
        </div>
    );
};
