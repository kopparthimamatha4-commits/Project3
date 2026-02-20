import React from 'react';
import dynamic from 'next/dynamic';
import { MapRouteStatus } from './InteractiveMap';

const InteractiveMap = dynamic(() => import('./InteractiveMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-50 animate-pulse" />
});

const RiderInteractiveMap = dynamic(() => import('./RiderInteractiveMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-sky-50 animate-pulse" />
});

const DriverInteractiveMap = dynamic(() => import('./DriverInteractiveMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-green-50 animate-pulse" />
});

const PremiumRoutePreview = dynamic(() => import('./PremiumRoutePreview'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-sky-50 animate-pulse" />
});

const DriverPickupMap = dynamic(() => import('./DriverPickupMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-50 animate-pulse" />
});

const RiderAssignedMap = dynamic(() => import('./RiderAssignedMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-sky-50 animate-pulse" />
});

// Update MapContainerProps to pass through to InteractiveMap
interface MapContainerProps {
    startLocation?: { lat: number; lng: number; name?: string };
    pickup?: { lat: number; lng: number; name?: string } | null;
    dropoff?: { lat: number; lng: number; name?: string } | null;
    driverLocation?: { lat: number; lng: number; name?: string } | null;
    riderLocation?: { lat: number; lng: number; name?: string } | null;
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
    riderLocation,
    accuracy
}) => {
    const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);

    // Default to Pickup, then Dropoff, then Hyderabad
    let center: [number, number] = [17.3850, 78.4867];

    if (startLocation && isValid(startLocation.lat) && isValid(startLocation.lng)) {
        center = [startLocation.lat, startLocation.lng];
    } else if (pickup && isValid(pickup.lat) && isValid(pickup.lng)) {
        center = [pickup.lat, pickup.lng];
    } else if (riderLocation && isValid(riderLocation.lat) && isValid(riderLocation.lng)) {
        center = [riderLocation.lat, riderLocation.lng];
    } else if (driverLocation && isValid(driverLocation.lat) && isValid(driverLocation.lng)) {
        center = [driverLocation.lat, driverLocation.lng];
    } else if (dropoff && isValid(dropoff.lat) && isValid(dropoff.lng)) {
        center = [dropoff.lat, dropoff.lng];
    }

    // Use PremiumRoutePreview for location selection states (preview, fare_confirm, finding) and incoming requests for drivers
    const usePremiumPreview =
        ((theme === 'rider' && ['preview', 'fare_confirm', 'finding'].includes(routeStatus || '')) ||
            (theme === 'driver' && routeStatus === 'incoming_request')) &&
        pickup && isValid(pickup.lat) && isValid(pickup.lng) &&
        dropoff && isValid(dropoff.lat) && isValid(dropoff.lng);

    // Use Post-Accept map for driver en-route to pickup or rider waiting for driver
    const postAcceptStates = ['driver_accepted', 'driver_en_route', 'driver_arrived', 'arriving', 'assigned'];
    const usePostAcceptMap =
        postAcceptStates.includes(routeStatus || '') &&
        pickup && isValid(pickup.lat) && isValid(pickup.lng) &&
        dropoff && isValid(dropoff.lat) && isValid(dropoff.lng) &&
        driverLocation && isValid(driverLocation.lat) && isValid(driverLocation.lng);

    return (
        <div className={className}>
            {usePremiumPreview ? (
                <PremiumRoutePreview
                    pickup={pickup!}
                    dropoff={dropoff!}
                    className="w-full h-full"
                />
            ) : usePostAcceptMap ? (
                theme === 'driver' ? (
                    <DriverPickupMap
                        pickup={pickup!}
                        dropoff={dropoff!}
                        driverLocation={driverLocation!}
                        className="w-full h-full"
                    />
                ) : (
                    <RiderAssignedMap
                        pickup={pickup!}
                        dropoff={dropoff!}
                        driverLocation={driverLocation!}
                        className="w-full h-full"
                    />
                )
            ) : theme === 'rider' ? (
                <RiderInteractiveMap
                    center={center}
                    zoom={18}
                    pickup={pickup}
                    dropoff={dropoff}
                    driverLocation={driverLocation}
                    riderLocation={riderLocation}
                    routeStatus={routeStatus}
                    showSurge={false}
                    nearbyDrivers={nearbyDrivers}
                    accuracy={accuracy}
                />
            ) : (
                <DriverInteractiveMap
                    center={center}
                    zoom={18}
                    pickup={pickup}
                    dropoff={dropoff}
                    driverLocation={driverLocation}
                    routeStatus={routeStatus}
                    accuracy={accuracy}
                />
            )}
        </div>
    );
};
