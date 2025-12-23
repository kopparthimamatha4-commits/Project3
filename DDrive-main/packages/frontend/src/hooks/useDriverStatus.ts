import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

interface DriverLocation {
    latitude: number;
    longitude: number;
    accuracy: number;
    timestamp: number;
}

interface DriverStatus {
    driverId: string;
    status: 'online' | 'offline';
    location: DriverLocation | null;
    lastUpdated: string;
}

export const useDriverStatus = (driverId: string) => {
    const [status, setStatus] = useState<'online' | 'offline'>('offline');
    const [location, setLocation] = useState<DriverLocation | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showLocationModal, setShowLocationModal] = useState(false);
    const [locationWatchId, setLocationWatchId] = useState<number | null>(null);

    // Fetch current status on mount
    useEffect(() => {
        fetchDriverStatus();
    }, [driverId]);

    // Cleanup location watch on unmount
    useEffect(() => {
        return () => {
            if (locationWatchId !== null) {
                navigator.geolocation.clearWatch(locationWatchId);
            }
        };
    }, [locationWatchId]);

    const fetchDriverStatus = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/drivers/status/${driverId}`);
            if (response.data.success) {
                setStatus(response.data.data.status);
                setLocation(response.data.data.location);
            }
        } catch (err) {
            console.error('Failed to fetch driver status:', err);
        }
    };

    const updateStatus = async (newStatus: 'online' | 'offline', currentLocation: DriverLocation | null) => {
        try {
            setLoading(true);
            setError(null);

            const response = await axios.put(`${API_BASE_URL}/drivers/status/${driverId}`, {
                status: newStatus,
                location: currentLocation
            });

            if (response.data.success) {
                setStatus(newStatus);
                setLocation(currentLocation);
                return true;
            }
            return false;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update status');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const startLocationTracking = () => {
        if ('geolocation' in navigator) {
            const watchId = navigator.geolocation.watchPosition(
                (position) => {
                    const newLocation: DriverLocation = {
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy,
                        timestamp: position.timestamp
                    };
                    setLocation(newLocation);

                    // Update location on server if online
                    if (status === 'online') {
                        updateStatus('online', newLocation);
                    }
                },
                (error) => {
                    console.error('Location tracking error:', error);
                    setError('Failed to track location');
                },
                {
                    enableHighAccuracy: true,
                    timeout: 5000,
                    maximumAge: 0
                }
            );
            setLocationWatchId(watchId);
        }
    };

    const stopLocationTracking = () => {
        if (locationWatchId !== null) {
            navigator.geolocation.clearWatch(locationWatchId);
            setLocationWatchId(null);
        }
    };

    const goOnline = useCallback(() => {
        if (!location) {
            // Show location permission modal
            setShowLocationModal(true);
        } else {
            // Already have location, go online
            updateStatus('online', location);
            startLocationTracking();
        }
    }, [location]);

    const goOffline = useCallback(async () => {
        const success = await updateStatus('offline', null);
        if (success) {
            stopLocationTracking();
            setLocation(null);
        }
    }, []);

    const handleLocationPermissionGranted = (position: GeolocationPosition) => {
        const newLocation: DriverLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
        };
        setLocation(newLocation);
        updateStatus('online', newLocation);
        startLocationTracking();
        setShowLocationModal(false);
    };

    const handleLocationPermissionDenied = () => {
        setError('Location permission is required to go online');
        setShowLocationModal(false);
    };

    const toggleStatus = () => {
        if (status === 'offline') {
            goOnline();
        } else {
            goOffline();
        }
    };

    return {
        status,
        location,
        loading,
        error,
        showLocationModal,
        setShowLocationModal,
        goOnline,
        goOffline,
        toggleStatus,
        handleLocationPermissionGranted,
        handleLocationPermissionDenied
    };
};
