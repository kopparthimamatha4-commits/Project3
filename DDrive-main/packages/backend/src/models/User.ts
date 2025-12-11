export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    passwordHash: string;
    role: 'rider' | 'driver' | 'admin';
    rating?: number;
    profileImage?: string;
    savedPlaces?: SavedPlace[];
    walletBalance?: number;
    paymentMethods?: PaymentMethod[];
    createdAt: Date;
    preferences?: {
        theme?: 'light' | 'dark' | 'system';
        notifications?: boolean;
        language?: string;
    };
    vehicles?: Vehicle[];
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
