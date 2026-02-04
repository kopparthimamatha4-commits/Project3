import { api } from './api';

export interface Vehicle {
    _id: string;
    riderId: string;
    vehicleModel: string;
    brand: string;
    year: number;
    color: string;
    plateNumber: string;
    transmission: 'manual' | 'automatic';
    fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid';
    seatingCapacity: number;
    images?: string[];
    isActive: boolean;
    createdAt: Date;
}

export interface VehicleFormData {
    vehicleModel: string;
    brand: string;
    year: number;
    color: string;
    plateNumber: string;
    transmission: 'manual' | 'automatic';
    fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid';
    seatingCapacity: number;
}

export const vehicleService = {
    /**
     * Get all vehicles for current rider
     */
    getVehicles: async (): Promise<{ success: boolean; vehicles: Vehicle[] }> => {
        return await api.get('/rider/vehicles');
    },

    /**
     * Get single vehicle by ID
     */
    getVehicle: async (vehicleId: string): Promise<{ success: boolean; vehicle: Vehicle }> => {
        return await api.get(`/rider/vehicles/${vehicleId}`);
    },

    /**
     * Add new vehicle
     */
    addVehicle: async (data: VehicleFormData): Promise<{ success: boolean; vehicle: Vehicle }> => {
        return await api.post('/rider/vehicles', data);
    },

    /**
     * Update vehicle
     */
    updateVehicle: async (vehicleId: string, data: Partial<VehicleFormData>): Promise<{ success: boolean; vehicle: Vehicle }> => {
        return await api.put(`/rider/vehicles/${vehicleId}`, data);
    },

    /**
     * Delete vehicle
     */
    deleteVehicle: async (vehicleId: string): Promise<{ success: boolean; message: string }> => {
        return await api.delete(`/rider/vehicles/${vehicleId}`);
    },

    /**
     * Upload vehicle image
     */
    uploadVehicleImage: async (vehicleId: string, file: File): Promise<{ success: boolean; url: string }> => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('vehicleId', vehicleId);
        return await api.post('/rider/vehicles/upload-image', formData);
    },

    /**
     * Toggle vehicle active status
     */
    toggleVehicleStatus: async (vehicleId: string, isActive: boolean): Promise<{ success: boolean; vehicle: Vehicle }> => {
        return await api.put(`/rider/vehicles/${vehicleId}/status`, { isActive });
    }
};
