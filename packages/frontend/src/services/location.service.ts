import { api } from './api';

export interface SavedLocation {
    _id: string;
    userId: string;
    label: 'home' | 'office' | 'other';
    customLabel?: string;
    address: string;
    location: {
        type: 'Point';
        coordinates: [number, number]; // [lng, lat]
    };
    createdAt: Date;
}

export interface LocationFormData {
    label: 'home' | 'office' | 'other';
    customLabel?: string;
    address: string;
    lat: number;
    lng: number;
}

export const locationService = {
    /**
     * Get all saved locations
     */
    getSavedLocations: async (): Promise<{ success: boolean; locations: SavedLocation[] }> => {
        return await api.get('/rider/locations');
    },

    /**
     * Get single saved location
     */
    getSavedLocation: async (locationId: string): Promise<{ success: boolean; location: SavedLocation }> => {
        return await api.get(`/rider/locations/${locationId}`);
    },

    /**
     * Add new saved location
     */
    addSavedLocation: async (data: LocationFormData): Promise<{ success: boolean; location: SavedLocation }> => {
        return await api.post('/rider/locations', {
            label: data.label,
            customLabel: data.customLabel,
            address: data.address,
            location: {
                type: 'Point',
                coordinates: [data.lng, data.lat]
            }
        });
    },

    /**
     * Update saved location
     */
    updateSavedLocation: async (locationId: string, data: Partial<LocationFormData>): Promise<{ success: boolean; location: SavedLocation }> => {
        const payload: any = {};
        if (data.label) payload.label = data.label;
        if (data.customLabel) payload.customLabel = data.customLabel;
        if (data.address) payload.address = data.address;
        if (data.lat && data.lng) {
            payload.location = {
                type: 'Point',
                coordinates: [data.lng, data.lat]
            };
        }
        return await api.put(`/rider/locations/${locationId}`, payload);
    },

    /**
     * Delete saved location
     */
    deleteSavedLocation: async (locationId: string): Promise<{ success: boolean; message: string }> => {
        return await api.delete(`/rider/locations/${locationId}`);
    },

    /**
     * Get location by label (home/office)
     */
    getLocationByLabel: async (label: 'home' | 'office'): Promise<{ success: boolean; location: SavedLocation | null }> => {
        return await api.get(`/rider/locations/label/${label}`);
    },

    /**
     * Geocode address to coordinates
     */
    geocodeAddress: async (address: string): Promise<{
        success: boolean;
        results: Array<{
            address: string;
            lat: number;
            lng: number;
        }>;
    }> => {
        return await api.post('/locations/geocode', { address });
    },

    /**
     * Reverse geocode coordinates to address
     */
    reverseGeocode: async (lat: number, lng: number): Promise<{
        success: boolean;
        address: string;
    }> => {
        return await api.post('/locations/reverse-geocode', { lat, lng });
    },

    /**
     * Get nearby drivers (for riders)
     */
    getNearbyDrivers: async (lat: number, lng: number, radius: number = 5000): Promise<{
        success: boolean;
        drivers: Array<{
            driverId: string;
            name: string;
            rating: number;
            distance: number;
            location: { lat: number; lng: number };
        }>;
    }> => {
        return await api.get(`/rider/nearby-drivers?lat=${lat}&lng=${lng}&radius=${radius}`);
    }
};
