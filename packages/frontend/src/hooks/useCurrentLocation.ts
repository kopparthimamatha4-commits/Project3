import { useState, useEffect, useCallback } from 'react';
import { api } from '@/services/api';

interface LocationState {
    lat: number;
    lng: number;
    address: string;
    name: string;
}

import { useLocation } from '@/context/LocationContext';
import { useMemo } from 'react';

interface LocationState {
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
        loading
    } = useLocation();

    const location: LocationState | null = useMemo(() => {
        if (!currentLocation) return null;
        return {
            lat: currentLocation.lat,
            lng: currentLocation.lng,
            name: locationName,
            address: locationAddress
        };
    }, [currentLocation, locationName, locationAddress]);

    const toggleLocation = () => {
        setLocationEnabled(!locationEnabled);
    };

    return {
        location,
        loading,
        error: null, // Context handles errors differently, or we can add error state to context later
        isEnabled: locationEnabled,
        detectLocation: retryLocationUpdate,
        toggleLocation
    };
};
