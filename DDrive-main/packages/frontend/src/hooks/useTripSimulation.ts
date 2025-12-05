import { useState, useEffect, useRef } from 'react';

// Types
export type TripStatus =
    | 'idle'
    | 'searching'
    | 'assigned'
    | 'arriving'
    | 'in_progress'
    | 'completed';

interface Coordinates {
    lat: number;
    lng: number;
}

interface UseTripSimulationProps {
    pickup: Coordinates | null;
    dropoff: Coordinates | null;
}

export const useTripSimulation = ({ pickup, dropoff }: UseTripSimulationProps) => {
    const [status, setStatus] = useState<TripStatus>('idle');
    const [driverLocation, setDriverLocation] = useState<Coordinates | null>(null);
    const [nearbyDrivers, setNearbyDrivers] = useState<Coordinates[]>([]);
    const [eta, setEta] = useState<string | null>(null);
    const [routeProgress, setRouteProgress] = useState(0); // 0 to 100

    // Refs for animation loops
    const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const movementIntervalRef = useRef<NodeJS.Timeout | null>(null);

    // 1. Generate Nearby Drivers (Idle State)
    useEffect(() => {
        if (pickup && status === 'idle') {
            // Generate 3-5 random drivers around pickup
            const drivers = Array.from({ length: 4 }).map(() => ({
                lat: pickup.lat + (Math.random() - 0.5) * 0.01,
                lng: pickup.lng + (Math.random() - 0.5) * 0.01,
            }));
            setNearbyDrivers(drivers);
        }
    }, [pickup, status]);

    // 2. Start Booking Flow
    const startBooking = () => {
        setStatus('searching');

        // Simulate searching delay (3 seconds)
        searchTimeoutRef.current = setTimeout(() => {
            assignDriver();
        }, 3000);
    };

    // 3. Assign Driver
    const assignDriver = () => {
        if (!pickup) return;

        setStatus('assigned');
        // Start driver slightly away from pickup
        const startLat = pickup.lat + 0.005;
        const startLng = pickup.lng + 0.005;
        setDriverLocation({ lat: startLat, lng: startLng });
        setEta('4 min');

        // Transition to Arriving after 2 seconds
        setTimeout(() => {
            setStatus('arriving');
            simulateMovement(
                { lat: startLat, lng: startLng },
                pickup,
                5000, // 5 seconds to arrive
                () => {
                    setStatus('in_progress');
                    startTrip();
                }
            );
        }, 2000);
    };

    // 4. Start Trip (Pickup -> Dropoff)
    const startTrip = () => {
        if (!pickup || !dropoff) return;

        setEta('15 min');
        simulateMovement(
            pickup,
            dropoff,
            10000, // 10 seconds trip
            () => {
                setStatus('completed');
                setDriverLocation(null);
            }
        );
    };

    // Helper: Linear Interpolation Movement
    const simulateMovement = (
        start: Coordinates,
        end: Coordinates,
        duration: number,
        onComplete: () => void
    ) => {
        const startTime = Date.now();

        if (movementIntervalRef.current) clearInterval(movementIntervalRef.current);

        movementIntervalRef.current = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            setRouteProgress(progress * 100);

            const currentLat = start.lat + (end.lat - start.lat) * progress;
            const currentLng = start.lng + (end.lng - start.lng) * progress;

            setDriverLocation({ lat: currentLat, lng: currentLng });

            if (progress >= 1) {
                if (movementIntervalRef.current) clearInterval(movementIntervalRef.current);
                onComplete();
            }
        }, 50); // 20fps update
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
            if (movementIntervalRef.current) clearInterval(movementIntervalRef.current);
        };
    }, []);

    const resetTrip = () => {
        setStatus('idle');
        setDriverLocation(null);
        setRouteProgress(0);
        setEta(null);
    };

    return {
        status,
        driverLocation,
        nearbyDrivers,
        eta,
        routeProgress,
        startBooking,
        resetTrip
    };
};
