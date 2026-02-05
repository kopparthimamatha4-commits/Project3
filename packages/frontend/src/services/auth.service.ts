import { api } from './api';

<<<<<<< HEAD
export interface AuthResponse {
    success: boolean;
    token?: string;
    user?: {
        id: string;
        phone: string;
        email?: string;
        role: 'rider' | 'driver' | 'admin';
        isVerified: boolean;
        status: string;
        name?: string;
    };
    profile?: any;
    isNewUser?: boolean;
    message?: string;
    dev_otp?: string; // For development only
}

export interface SignupData {
    fullName: string;
    email?: string;
    phone: string;
    gender?: string;
    password?: string;
    role: 'rider' | 'driver' | 'admin';
}

export const authService = {
    /**
     * Step 1: Request OTP for phone number
     */
    sendOtp: async (phone: string): Promise<AuthResponse> => {
        return await api.post('/auth/request-otp', { phone });
    },

    /**
     * Step 2: Verify OTP and login/signup
     * If user exists: returns token + user data
     * If new user: returns isNewUser flag
     */
    verifyOtp: async (phone: string, otp: string, role?: 'rider' | 'driver' | 'admin'): Promise<AuthResponse> => {
        return await api.post('/auth/verify-otp', { phone, otp, role });
    },

    /**
     * Step 2b: Login with Password
     */
    loginWithPassword: async (identifier: string, password: string): Promise<AuthResponse> => {
        return await api.post('/auth/login', { identifier, password });
    },

    /**
     * Register new user (Direct)
     */
    register: async (data: SignupData): Promise<AuthResponse> => {
        return await api.post('/auth/register', data);
    },

    /**
     * Step 3: Complete signup with additional details
     * (Called after OTP verification for legacy/hybrid flow)
     */
    completeSignup: async (data: SignupData): Promise<AuthResponse> => {
        const token = localStorage.getItem('token');
        if (!token) {
            // Fallback to register if no token
            return authService.register(data);
        }
        return await api.post('/auth/complete-signup', data);
    },

    /**
     * Update user profile
     */
    updateProfile: async (data: any): Promise<AuthResponse> => {
        return await api.put('/auth/update-profile', data);
    },

    /**
     * Get current authenticated user
     */
    getCurrentUser: async (): Promise<AuthResponse> => {
        return await api.get('/auth/me');
    },

    /**
     * Logout - clear local storage
     */
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('profile');
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated: (): boolean => {
        const token = localStorage.getItem('token');
        return !!token;
    },

    /**
     * Get stored token
     */
    getToken: (): string | null => {
        return localStorage.getItem('token');
    },

    /**
     * Store auth data in localStorage
     */
    storeAuthData: (token: string, user: any, profile?: any) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        if (profile) {
            localStorage.setItem('profile', JSON.stringify(profile));
        }
    },

    /**
     * Get stored user data
     */
    getStoredUser: () => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch (e) {
                return null;
            }
        }
        return null;
    },

    /**
     * Legacy methods for compatibility
     */
    login: async (credentials: { phone: string; otp: string; role?: 'rider' | 'driver' | 'admin' }): Promise<AuthResponse> => {
        return authService.verifyOtp(credentials.phone, credentials.otp, credentials.role);
    },

    signup: async (data: SignupData): Promise<AuthResponse> => {
        return authService.completeSignup(data);
    },

    resetPassword: (data: any) => {
        throw new Error('Password reset not implemented - use OTP login');
    }
=======
export const authService = {
    login: (credentials: any) => api.post('/auth/login', credentials),
    signup: (data: any) => api.post('/auth/signup', data),
>>>>>>> origin/feature/all-ui-updates
};
