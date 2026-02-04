import { api } from './api';

export interface RiderProfile {
    _id: string;
    userId: string;
    name: string;
    profileImage?: string;
    preferences?: {
        language: string;
        notificationEnabled: boolean;
    };
    vehicles?: string[];
    savedLocations?: string[];
    emergencyContact?: {
        name: string;
        phone: string;
        relation: string;
    };
    joinedAt: Date;
}

export interface DriverProfile {
    _id: string;
    userId: string;
    name: string;
    profileImage?: string;
    experienceYears: number;
    transmissionExpertise: 'manual' | 'automatic' | 'both';
    rating: number;
    totalRatings: number;
    isOnline: boolean;
    documents?: string[];
    currentLocation?: {
        type: string;
        coordinates: [number, number];
        address?: string;
    };
    joinedAt: Date;
}

export const profileService = {
    /**
     * Get Rider Profile
     */
    getRiderProfile: async (): Promise<{ success: boolean; profile: RiderProfile }> => {
        return await api.get('/rider/profile');
    },

    /**
     * Update Rider Profile
     */
    updateRiderProfile: async (data: Partial<RiderProfile>): Promise<{ success: boolean; profile: RiderProfile }> => {
        return await api.put('/rider/profile', data);
    },

    /**
     * Upload Rider Profile Image
     */
    uploadRiderProfileImage: async (file: File): Promise<{ success: boolean; url: string }> => {
        const formData = new FormData();
        formData.append('file', file);
        return await api.post('/auth/upload', formData);
    },

    /**
     * Get Driver Profile
     */
    getDriverProfile: async (): Promise<{ success: boolean; profile: DriverProfile }> => {
        return await api.get('/driver/profile');
    },

    /**
     * Update Driver Profile
     */
    updateDriverProfile: async (data: Partial<DriverProfile>): Promise<{ success: boolean; profile: DriverProfile }> => {
        return await api.put('/driver/profile', data);
    },

    /**
     * Upload Driver Profile Image
     */
    uploadDriverProfileImage: async (file: File): Promise<{ success: boolean; url: string }> => {
        const formData = new FormData();
        formData.append('file', file);
        return await api.post('/auth/upload', formData);
    },

    /**
     * Update Driver Location
     */
    updateDriverLocation: async (location: { lat: number; lng: number; address?: string }): Promise<{ success: boolean }> => {
        return await api.put('/driver/location', {
            location: {
                type: 'Point',
                coordinates: [location.lng, location.lat],
                address: location.address
            }
        });
    },

    /**
     * Toggle Driver Online Status
     */
    toggleDriverStatus: async (isOnline: boolean): Promise<{ success: boolean; isOnline: boolean }> => {
        return await api.put('/driver/status', { isOnline });
    }
};
