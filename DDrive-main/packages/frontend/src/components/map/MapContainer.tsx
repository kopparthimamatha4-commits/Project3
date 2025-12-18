import React from 'react';
import dynamic from 'next/dynamic';

const InteractiveMap = dynamic(() => import('./InteractiveMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-900 animate-pulse" />
});

// Update MapContainerProps to pass through to InteractiveMap
interface MapContainerProps {
    startLocation?: { lat: number; lng: number };
    pickup?: { lat: number; lng: number } | null;
    dropoff?: { lat: number; lng: number } | null;
    routeStatus?: any;
    className?: string;
    showZoomControls?: boolean;
}

export const MapContainer: React.FC<MapContainerProps> = ({
    startLocation,
    pickup,
    dropoff,
    routeStatus,
    className,
    showZoomControls = false
}) => {
    // Default to Hyderabad
    const center: [number, number] = startLocation
        ? [startLocation.lat, startLocation.lng]
        : [17.3850, 78.4867];

    return (
        <div className={className}>
            <InteractiveMap
                center={center}
                zoom={14}
                pickup={pickup}
                dropoff={dropoff}
                driverLocation={startLocation}
                routeStatus={routeStatus}
                showSurge={false}
                nearbyDrivers={[]}
            />
        </div>
    );
};
