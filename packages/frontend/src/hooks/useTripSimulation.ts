import { useState, useEffect, useRef } from 'react';

// Types
export type TripStatus =
    | 'idle'
    | 'searching'
    | 'driver_found' // New: Waiting for user confirmation
    | 'arriving'
    | 'arrived'      // New: Driver at pickup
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
        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);

        if (pickup && isValid(pickup.lat) && isValid(pickup.lng) && status === 'idle') {
            // Generate 3-5 random drivers around pickup
            const drivers = Array.from({ length: 4 }).map(() => ({
                lat: pickup.lat + (Math.random() - 0.5) * 0.01,
                lng: pickup.lng + (Math.random() - 0.5) * 0.01,
            }));
            setNearbyDrivers(drivers);
        }
    }, [pickup?.lat, pickup?.lng, status]);

    // 2. Start Booking Flow
    const startBooking = () => {
        setStatus('searching');

        // Simulate searching delay (3 seconds) -> Driver Found
        searchTimeoutRef.current = setTimeout(() => {
            // Force transition for demo robustness
            // Use current pickup or fallback for driver location
            let startLat = 17.3850;
            let startLng = 78.4867;

            const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
            if (pickup && isValid(pickup.lat)) {
                startLat = pickup.lat + 0.005;
                startLng = pickup.lng + 0.005;
            }

            setDriverLocation({ lat: startLat, lng: startLng });
            setEta('3 min');
            setStatus('driver_found'); // Wait for confirmation
        }, 3000);
    };

    // 3. User Confirms Driver -> Arriving
    const confirmDriver = () => {
        setStatus('arriving');
        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);

        // Use current driver location or fallback near pickup
        const startLoc = driverLocation || (pickup ? { lat: pickup.lat + 0.005, lng: pickup.lng + 0.005 } : { lat: 17.0, lng: 78.0 });

        if (!pickup || !isValid(pickup.lat)) return;

        // Simulate Driver Arriving (8s - increased for visibility)
        simulateMovement(
            startLoc,
            pickup,
            8000,
            () => {
                setStatus('arrived');
                setEta('Arrived');
            }
        );
    };

    // 4. Start Trip (OTP Verified) -> In Progress
    const startRide = () => {
        if (!pickup || !dropoff) return;
        setStatus('in_progress');
        setEta('15 min');

        simulateMovement(
            pickup,
            dropoff,
            15000, // 15 seconds trip - increased for visibility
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
        const isValid = (n: any) => typeof n === 'number' && Number.isFinite(n);
        if (!isValid(start.lat) || !isValid(start.lng) || !isValid(end.lat) || !isValid(end.lng)) {
            console.warn("Invalid coordinates for movement simulation", { start, end });
            return;
        }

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

    const endRide = () => {
        if (movementIntervalRef.current) clearInterval(movementIntervalRef.current);
        setStatus('completed');
        setDriverLocation(null);
    };

    return {
        status,
        driverLocation,
        nearbyDrivers,
        eta,
        routeProgress,
        startBooking,
        confirmDriver,
        startRide,
        endRide,
        resetTrip
    };
};
