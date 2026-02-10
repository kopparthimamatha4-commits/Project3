import { useLocation } from '@/context/LocationContext';
import { useMemo } from 'react';

export interface LocationState {
    lat: number;
    lng: number;
    address: string;
    name: string;
}

export const useCurrentLocation = () => {
    const {
        currentLocation,
        locationName,
        locationAddress,
        locationEnabled,
        setLocationEnabled,
        retryLocationUpdate,
        locationTrigger,
        loading,
        accuracy
    } = useLocation();

    const location: LocationState | null = useMemo(() => {
        if (!currentLocation) return null;
        return {
            lat: currentLocation.lat,
            lng: currentLocation.lng,
            name: locationName || '',
            address: locationAddress || ''
        };
    }, [currentLocation, locationName, locationAddress]);

    const toggleLocation = () => {
        setLocationEnabled(!locationEnabled);
    };

    return {
        location,
        loading,
        accuracy,
        error: null,
        isEnabled: locationEnabled,
        detectLocation: retryLocationUpdate,
        toggleLocation
    };
};
