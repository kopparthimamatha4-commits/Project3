export interface RideRequest {
    id: string;
    riderId: string;
    riderName: string;
    riderRating: number;
    pickupLocation: string;
    dropoffLocation: string;
    rideType: string;
    distance: string;
    estimatedDuration: string;
    estimatedEarnings: string;
    timestamp: Date;
}

export interface DriverStatus {
    isOnline: boolean;
    currentLocation?: {
        lat: number;
        lng: number;
    };
}

export interface DashboardStats {
    todayEarnings: number;
    completedRides: number;
    averageRating: number;
    totalHours: number;
}
