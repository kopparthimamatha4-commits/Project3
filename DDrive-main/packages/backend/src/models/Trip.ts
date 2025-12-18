export interface Location {
    lat: number;
    lng: number;
    name: string;
    address: string;
}

export interface Driver {
    id: string;
    name: string;
    rating: number;
    vehicleType: string;
    vehicleModel: string;
    vehicleNumber: string;
    phone: string;
    photo?: string;
    currentLocation?: { lat: number; lng: number };
}

export interface Trip {
    id: string;
    riderId: string;
    driverId?: string;
    pickup: Location;
    dropoff: Location;
    status: 'searching' | 'driver_found' | 'assigned' | 'arriving' | 'arrived' | 'in_progress' | 'completed' | 'cancelled';
    vehicleType: string;
    fare: number;
    distance: number;
    duration: number;
    eta?: number;
    driver?: Driver;
    rating?: number;
    paymentMethod?: string;
    otp?: string;
    createdAt: Date;
    startedAt?: Date;
    completedAt?: Date;
}

export interface Transaction {
    id: string;
    userId: string;
    title: string;
    amount: number;
    type: 'credit' | 'debit';
    method: string;
    status: 'pending' | 'completed' | 'failed';
    tripId?: string;
    createdAt: Date;
}
