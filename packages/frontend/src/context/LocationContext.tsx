import React, { createContext, useContext, useState, useEffect } from 'react';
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
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [locationEnabled, setLocationEnabled] = useState(true);
    const [locationTrigger, setLocationTrigger] = useState(0);
    const [currentLocation, setCurrentLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [locationName, setLocationName] = useState<string>("Locating...");
    const [locationAddress, setLocationAddress] = useState<string>("");
    const [loading, setLoading] = useState(false);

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

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setCurrentLocation({
                    lat: latitude,
                    lng: longitude
                });

                // Fetch address
                fetchAddress(latitude, longitude);
                setLoading(false);
            },
            (error) => {
                console.warn("Location fetch error", error);
                setLocationName("Location Error");
                setLoading(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );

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
            loading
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
