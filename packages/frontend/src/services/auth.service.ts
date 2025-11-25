import { api } from './api';

export const authService = {
    login: (credentials: any) => api.post('/auth/login', credentials),
    signup: (data: any) => api.post('/auth/signup', data),
};
