import { api } from './api';

<<<<<<< HEAD
export interface Location {
    lat: number;
    lng: number;
    address: string;
}

export interface Booking {
    _id: string;
    riderId: string;
    driverId?: string;
    vehicleId: string;
    pickupLocation: Location;
    dropoffLocation: Location;
    stops?: Location[];
    bookingType: 'daily' | 'hourly' | 'outstation';
    status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
    scheduledTime?: Date;
    startTime?: Date;
    endTime?: Date;
    duration?: number;
    distance?: number;
    fare: {
        baseFare: number;
        distanceFare: number;
        timeFare: number;
        total: number;
    };
    paymentStatus: 'pending' | 'paid' | 'failed';
    paymentMethod?: 'cash' | 'card' | 'wallet';
    otp?: string;
    rating?: {
        score: number;
        comment?: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

export interface BookingRequest {
    vehicleId: string;
    pickupLocation: Location;
    dropoffLocation: Location;
    stops?: Location[];
    bookingType: 'daily' | 'hourly' | 'outstation';
    scheduledTime?: string;
    preferences?: {
        driverGender?: 'male' | 'female' | 'any';
        transmission?: 'manual' | 'automatic' | 'any';
    };
}

export const bookingService = {
    /**
     * Create new booking
     */
    createBooking: async (data: BookingRequest): Promise<{ success: boolean; booking: Booking }> => {
        return await api.post('/bookings', data);
    },

    /**
     * Get all bookings for current user
     */
    getBookings: async (params?: {
        status?: string;
        limit?: number;
        page?: number;
    }): Promise<{ success: boolean; bookings: Booking[]; total: number }> => {
        const queryParams = new URLSearchParams();
        if (params?.status) queryParams.append('status', params.status);
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.page) queryParams.append('page', params.page.toString());

        const query = queryParams.toString();
        return await api.get(`/bookings${query ? '?' + query : ''}`);
    },

    /**
     * Get single booking by ID
     */
    getBooking: async (bookingId: string): Promise<{ success: boolean; booking: Booking }> => {
        return await api.get(`/bookings/${bookingId}`);
    },

    /**
     * Get active booking (in-progress or pending)
     */
    getActiveBooking: async (): Promise<{ success: boolean; booking: Booking | null }> => {
        return await api.get('/bookings/active');
    },

    /**
     * Cancel booking
     */
    cancelBooking: async (bookingId: string, reason?: string): Promise<{ success: boolean; message: string }> => {
        return await api.put(`/bookings/${bookingId}/cancel`, { reason });
    },

    /**
     * Rate completed booking
     */
    rateBooking: async (bookingId: string, rating: { score: number; comment?: string }): Promise<{ success: boolean; booking: Booking }> => {
        return await api.post(`/bookings/${bookingId}/rate`, rating);
    },

    /**
     * Get booking history
     */
    getBookingHistory: async (params?: {
        limit?: number;
        page?: number;
        startDate?: string;
        endDate?: string;
    }): Promise<{ success: boolean; bookings: Booking[]; total: number }> => {
        const queryParams = new URLSearchParams();
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.startDate) queryParams.append('startDate', params.startDate);
        if (params?.endDate) queryParams.append('endDate', params.endDate);

        const query = queryParams.toString();
        return await api.get(`/bookings/history${query ? '?' + query : ''}`);
    },

    /**
     * Driver: Accept booking
     */
    acceptBooking: async (bookingId: string): Promise<{ success: boolean; booking: Booking }> => {
        return await api.put(`/driver/bookings/${bookingId}/accept`, {});
    },

    /**
     * Driver: Start trip
     */
    startTrip: async (bookingId: string, otp: string): Promise<{ success: boolean; booking: Booking }> => {
        return await api.put(`/driver/bookings/${bookingId}/start`, { otp });
    },

    /**
     * Driver: Complete trip
     */
    completeTrip: async (bookingId: string): Promise<{ success: boolean; booking: Booking }> => {
        return await api.put(`/driver/bookings/${bookingId}/complete`, {});
    },

    /**
     * Get fare estimate
     */
    getFareEstimate: async (data: {
        pickupLocation: Location;
        dropoffLocation: Location;
        bookingType: 'daily' | 'hourly' | 'outstation';
    }): Promise<{
        success: boolean;
        estimate: {
            distance: number;
            duration: number;
            baseFare: number;
            distanceFare: number;
            timeFare: number;
            total: number;
        }
    }> => {
        return await api.post('/bookings/estimate', data);
    }
=======
export const bookingService = {
    create: (data: any) => api.post('/bookings', data),
    get: (id: string) => api.get(`/bookings/${id}`),
>>>>>>> origin/feature/all-ui-updates
};
