import { api } from './api';

interface Place {
    id: string;
    description: string;
    details?: any;
    location?: { lat: number; lng: number };
}

interface QuoteRequest {
    pickup: { lat: number; lng: number };
    dropoff: { lat: number; lng: number };
}

interface BookingRequest {
    pickup: { lat: number; lng: number; address: string };
    dropoff: { lat: number; lng: number; address: string };
    vehicleId: string;
    paymentMethod: string;
}

export const bookingService = {
    // Get fare estimates and vehicles
    getQuotes: async (data: QuoteRequest) => {
        return api.post('/bookings/quote', data);
    },

    // Create a new booking
    requestRide: async (data: BookingRequest) => {
        return api.post('/bookings/create', data);
    },

    // Poll status (searching -> assigned)
    getBookingStatus: async (bookingId: string) => {
        return api.get(`/bookings/${bookingId}/status`);
    },

    // Cancel booking
    cancelBooking: async (bookingId: string) => {
        return api.post(`/bookings/${bookingId}/cancel`, {});
    }
};
