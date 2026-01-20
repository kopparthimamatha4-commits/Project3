export interface User {
    id: string;
    email: string;
    phone: string;
    password?: string;
    name: string;
    role: 'rider' | 'driver' | 'admin';
    profileImage?: string;
    rating?: number;
    totalRides?: number;
    isVerified?: boolean;
    createdAt: string;

    // Rider specific
    savedPlaces?: SavedPlace[];
    paymentMethods?: PaymentMethod[];

    // Rider & Driver shared/specific
    gender?: string;
    city?: string;
    licenseNumber?: string;

    // New Vehicle fields (Rider owns vehicle now)
    vehicleCategory?: '2w' | '4w';
    vehicleType?: string; // e.g. Car, SUV, etc.
    vehicleModel?: string; // e.g. Swift
    vehicleNumber?: string;
    fuelType?: string;
    transmission?: string;
    experience?: string; // For drivers

    // Driver status
    isOnline?: boolean;
    currentLocation?: {
        lat: number;
        lng: number;
    };
    walletBalance?: number;
    vehicles?: Vehicle[];
    preferences?: {
        notifications?: boolean;
        theme?: 'light' | 'dark';
        language?: string;
    };
}

export interface Vehicle {
    id: string;
    make: string;
    model: string;
    plate: string;
    type: string;
    color?: string;
    documents?: {
        license?: string;
        insurance?: string;
        rc?: string;
    };
    vehicleImage?: string;
}

export interface SavedPlace {
    id: string;
    name: string;
    address: string;
    type: 'home' | 'work' | 'other';
}

export interface PaymentMethod {
    id: string;
    type: 'upi' | 'card';
    name: string;
    detail: string; // "Linked ••••@oksbi" or "Expires 12/26"
}
