import { useState, useEffect, useCallback } from 'react';

export interface Location {
    lat: number;
    lng: number;
    name?: string;
}

export function useCurrentLocation() {
    const [location, setLocation] = useState<Location | null>(null);
    const [isEnabled, setIsEnabled] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const toggleLocation = useCallback(() => {
        setIsEnabled((prev) => !prev);
    }, []);

    useEffect(() => {
        if (!isEnabled) {
            setLocation(null);
            setLoading(false);
            return;
        }

        if (typeof window === 'undefined' || !navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            setIsEnabled(false);
            return;
        }

        setLoading(true);

        const handleSuccess = (position: GeolocationPosition) => {
            const { latitude, longitude } = position.coords;
            setLocation({
                lat: latitude,
                lng: longitude,
                name: 'Current Location'
            });
            setLoading(false);
            setError(null);
        };

        const handleError = (error: GeolocationPositionError) => {
            setError(error.message);
            setLoading(false);
            setIsEnabled(false);
        };

        // Get initial position
        navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        });

        const watchId = navigator.geolocation.watchPosition(handleSuccess, handleError, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        });

        return () => navigator.geolocation.clearWatch(watchId);
    }, [isEnabled]);

    return { location, isEnabled, toggleLocation, loading, error };
}
