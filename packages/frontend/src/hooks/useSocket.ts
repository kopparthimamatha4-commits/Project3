import { useEffect, useState } from 'react';
<<<<<<< HEAD
import io, { Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4000';

export const useSocket = (tripId?: string) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [tripStatus, setTripStatus] = useState<{ status: string; eta?: number } | null>(null);

    useEffect(() => {
        const socketInstance = io(SOCKET_URL, {
            transports: ['websocket'],
            withCredentials: false
        });

        socketInstance.on('connect', () => {
            console.log('Socket connected');
            setIsConnected(true);
        });

        socketInstance.on('disconnect', () => {
            console.log('Socket disconnected');
            setIsConnected(false);
        });

        socketInstance.on('driver-location', (location: { lat: number; lng: number }) => {
            setDriverLocation(location);
        });

        socketInstance.on('trip-status', (data: { status: string; eta?: number }) => {
            setTripStatus(data);
        });

        setSocket(socketInstance);

        return () => {
            socketInstance.disconnect();
        };
    }, []);

    useEffect(() => {
        if (socket && tripId) {
            socket.emit('join-trip', tripId);
        }
    }, [socket, tripId]);

    const updateDriverLocation = (location: { lat: number; lng: number }) => {
        if (socket && tripId) {
            socket.emit('driver-location-update', { tripId, location });
        }
    };

    const updateTripStatus = (status: string, eta?: number) => {
        if (socket && tripId) {
            socket.emit('trip-status-update', { tripId, status, eta });
        }
    };

    return {
        socket,
        isConnected,
        driverLocation,
        tripStatus,
        updateDriverLocation,
        updateTripStatus,
    };
};
=======

export function useSocket() {
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // Initialize socket connection
        setIsConnected(true);
        return () => {
            // Cleanup
        };
    }, []);

    return { isConnected };
}
>>>>>>> origin/feature/all-ui-updates
