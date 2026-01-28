import { api } from './api';

export const authService = {
    login: (credentials: any) => api.post('/auth/login', credentials),
    signup: (data: any) => api.post('/auth/signup', data),
    sendOtp: (phone: string) => api.post('/auth/send-otp', { phone }),
    verifyOtp: (phone: string, otp: string) => api.post('/auth/verify-otp', { phone, otp }),
    resetPassword: (data: any) => api.post('/auth/reset-password', data),
};
