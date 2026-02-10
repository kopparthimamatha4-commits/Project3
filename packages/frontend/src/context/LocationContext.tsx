import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { api } from '@/services/api';

interface LocationContextType {
    locationEnabled: boolean;
    setLocationEnabled: (enabled: boolean) => void;
    retryLocationUpdate: () => void;
    locationTrigger: number;
    currentLocation: { lat: number, lng: number } | null;
    locationName: string;
    locationAddress: string;
    loading: boolean;
    accuracy?: number | null;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [locationEnabled, setLocationEnabled] = useState(true);
    const [locationTrigger, setLocationTrigger] = useState(0);
    const [currentLocation, setCurrentLocation] = useState<{ lat: number, lng: number } | null>(() => {
        if (typeof window !== 'undefined') {
            const cached = localStorage.getItem('last_known_location');
            if (cached) try { return JSON.parse(cached); } catch (e) { return null; }
        }
        return null;
    });
    const [accuracy, setAccuracy] = useState<number | null>(null);
    const [locationName, setLocationName] = useState<string>("Locating...");
    const [locationAddress, setLocationAddress] = useState<string>("");
    const [loading, setLoading] = useState(false);

    // Throttle address fetching
    const lastFetchTime = useRef<number>(0);

    const retryLocationUpdate = () => {
        if (locationEnabled) {
            setLocationTrigger(prev => prev + 1);
            setLocationName("Locating...");
        }
    };

    const fetchAddress = async (lat: number, lng: number) => {
        try {
            const res = await api.get(`/maps/reverse?lat=${lat}&lng=${lng}`);
            if (res.success && res.data) {
                const name = res.data.name || "Unknown Location";
                // Shorten name if it's too long for header
                const shortName = name.split(',')[0];

                setLocationName(shortName);
                setLocationAddress(res.data.address);
            } else {
                setLocationName("Detailed Location");
            }
        } catch (err) {
            console.error("Failed to reverse geocode", err);
            setLocationName("Location Detected");
        }
    };

    useEffect(() => {
        if (!locationEnabled) {
            setLocationName("Location Disabled");
            setCurrentLocation(null);
            return;
        }

        if (!navigator.geolocation) {
            setLocationName("Not Supported");
            return;
        }

        let watchId: number;

        const startWatching = (highAccuracy: boolean) => {
            console.log(`📡 Starting Location Watch (HighAccuracy: ${highAccuracy})`);
            setLoading(true);

            return navigator.geolocation.watchPosition(
                (position) => {
                    const { latitude, longitude, accuracy: acc } = position.coords;
                    console.log(`📍 Location Updated: ${latitude}, ${longitude} (Acc: ${acc}m)`);

                    const newLocation = { lat: latitude, lng: longitude };
                    setCurrentLocation(newLocation);
                    setAccuracy(acc);

                    // Cache for next session to avoid "Hyderabad" jump
                    localStorage.setItem('last_known_location', JSON.stringify(newLocation));

                    const now = Date.now();
                    if (now - lastFetchTime.current > 7000) {
                        fetchAddress(latitude, longitude);
                        lastFetchTime.current = now;
                    }
                    setLoading(false);
                },
                (error) => {
                    console.warn(`❌ Location error (HighAccuracy: ${highAccuracy}):`, error.message);

                    // If high accuracy failed/timed out, try lower accuracy once
                    if (highAccuracy && (error.code === 3 || error.code === 1)) {
                        console.log("🔄 Retrying with lower accuracy...");
                        navigator.geolocation.clearWatch(watchId);
                        watchId = startWatching(false);
                    } else if (!currentLocation) {
                        setLocationName("Location Error");
                    }
                    setLoading(false);
                },
                {
                    enableHighAccuracy: highAccuracy,
                    timeout: highAccuracy ? 8000 : 15000,
                    maximumAge: 0
                }
            );
        };

        watchId = startWatching(true);

        return () => {
            if (watchId) navigator.geolocation.clearWatch(watchId);
        };

    }, [locationEnabled, locationTrigger]);

    return (
        <LocationContext.Provider value={{
            locationEnabled,
            setLocationEnabled,
            retryLocationUpdate,
            locationTrigger,
            currentLocation,
            locationName,
            locationAddress,
            loading,
            accuracy
        }}>
            {children}
        </LocationContext.Provider>
    );
};

export const useLocation = () => {
    const context = useContext(LocationContext);
    if (context === undefined) {
        throw new Error('useLocation must be used within a LocationProvider');
    }
    return context;
};
