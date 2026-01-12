import React, { createContext, useContext, useState, useEffect } from 'react';

interface LocationContextType {
    locationEnabled: boolean;
    setLocationEnabled: (enabled: boolean) => void;
    retryLocationUpdate: () => void;
    locationTrigger: number;
    currentLocation: { lat: number, lng: number } | null;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [locationEnabled, setLocationEnabled] = useState(true);
    const [locationTrigger, setLocationTrigger] = useState(0);
    const [currentLocation, setCurrentLocation] = useState<{ lat: number, lng: number } | null>(null);

    const retryLocationUpdate = () => {
        if (locationEnabled) {
            setLocationTrigger(prev => prev + 1);
        }
    };

    useEffect(() => {
        if (locationEnabled && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setCurrentLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                (error) => {
                    console.warn("Location fetch error", error);
                }
            );
        }
    }, [locationEnabled, locationTrigger]);

    return (
        <LocationContext.Provider value={{ locationEnabled, setLocationEnabled, retryLocationUpdate, locationTrigger, currentLocation }}>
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
