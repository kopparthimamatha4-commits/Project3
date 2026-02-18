import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4001/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('rider_token') || localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// ==================== DASHBOARD API ====================
export const dashboardAPI = {
    getDashboard: (userId: string) => api.get(`/rider/dashboard/${userId}`),
};

// ==================== NOTIFICATIONS API ====================
export const notificationsAPI = {
    getAll: (userId: string) => api.get(`/rider/notifications/${userId}`),
    markAsRead: (id: string) => api.put(`/rider/notifications/${id}/read`),
    delete: (id: string) => api.delete(`/rider/notifications/${id}`),
};

// ==================== RIDES API ====================
export const ridesAPI = {
    getAll: (userId: string, status?: string) =>
        api.get(`/rider/rides/${userId}`, { params: { status } }),
    getById: (id: string) => api.get(`/rider/rides/detail/${id}`),
    rate: (id: string, rating: number, feedback?: string) =>
        api.post(`/rider/rides/${id}/rate`, { rating, feedback }),
    cancel: (id: string, reason: string) =>
        api.post(`/rider/rides/${id}/cancel`, { reason }),
};

// ==================== PROFILE API ====================
export const profileAPI = {
    get: (userId: string) => api.get(`/rider/profile/${userId}`),
    update: (userId: string, data: { name: string; email: string; phone: string }) =>
        api.put(`/rider/profile/${userId}`, data),
    addPlace: (userId: string, place: { label: string; address: string; coords: any }) =>
        api.post(`/rider/profile/${userId}/places`, place),
    updatePlace: (userId: string, placeId: string, place: { label: string; address: string; coords: any }) =>
        api.put(`/rider/profile/${userId}/places/${placeId}`, place),
    deletePlace: (userId: string, placeId: string) =>
        api.delete(`/rider/profile/${userId}/places/${placeId}`),
};

// ==================== WALLET API ====================
export const walletAPI = {
    get: (userId: string) => api.get(`/rider/wallet/${userId}`),
    addMoney: (userId: string, amount: number, method: string) =>
        api.post(`/rider/wallet/${userId}/add-money`, { amount, method }),
};

// ==================== SUPPORT API ====================
export const supportAPI = {
    submitTicket: (userId: string, ticket: { category: string; subject: string; message: string }) =>
        api.post(`/rider/support/${userId}/tickets`, ticket),
    getTickets: (userId: string) => api.get(`/rider/support/${userId}/tickets`),
};

// ==================== SETTINGS API ====================
export const settingsAPI = {
    get: (userId: string) => api.get(`/rider/settings/${userId}`),
    update: (userId: string, settings: any) =>
        api.put(`/rider/settings/${userId}`, settings),
};

// ==================== HELPER FUNCTIONS ====================
export const handleAPIError = (error: any) => {
    if (error.response) {
        // Server responded with error
        return {
            success: false,
            message: error.response.data.message || 'An error occurred',
            status: error.response.status
        };
    } else if (error.request) {
        // Request made but no response
        return {
            success: false,
            message: 'No response from server. Please check your connection.',
            status: 0
        };
    } else {
        // Something else happened
        return {
            success: false,
            message: error.message || 'An unexpected error occurred',
            status: 0
        };
    }
};

export default api;
