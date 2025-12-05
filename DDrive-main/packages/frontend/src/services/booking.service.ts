import { api } from './api';

export const bookingService = {
    create: (data: any) => api.post('/bookings', data),
    get: (id: string) => api.get(`/bookings/${id}`),
};
