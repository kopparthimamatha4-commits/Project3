import { api } from './api';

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

const getRoleFromPath = () => {
    if (typeof window === 'undefined') return null;
    const path = window.location.pathname;
    if (path.startsWith('/driver')) return 'driver';
    if (path.startsWith('/rider')) return 'rider';
    if (path.startsWith('/admin')) return 'admin';
    return null;
};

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
    loginWithPassword: async (identifier: string, password: string, role?: string): Promise<AuthResponse> => {
        return await api.post('/auth/login', { identifier, password, role });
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
        const token = authService.getToken();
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
        const role = getRoleFromPath();
        if (role) {
            localStorage.removeItem(`${role}_token`);
            localStorage.removeItem(`${role}_user`);
            localStorage.removeItem(`${role}_profile`);
        }
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('profile');
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated: (): boolean => {
        const token = authService.getToken();
        return !!token;
    },

    /**
     * Get stored token
     */
    getToken: (): string | null => {
        if (typeof window === 'undefined') return null;
        const role = getRoleFromPath();
        if (role) {
            const roleToken = localStorage.getItem(`${role}_token`);
            if (roleToken) return roleToken;
        }
        return localStorage.getItem('token');
    },

    /**
     * Store auth data in localStorage
     */
    storeAuthData: (token: string, user: any, profile?: any) => {
        const role = user.role;
        // Store both as global fallback and role-prefixed for isolation
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        localStorage.setItem(`${role}_token`, token);
        localStorage.setItem(`${role}_user`, JSON.stringify(user));

        if (profile) {
            localStorage.setItem('profile', JSON.stringify(profile));
            localStorage.setItem(`${role}_profile`, JSON.stringify(profile));
        }
    },

    /**
     * Get stored user data
     */
    getStoredUser: () => {
        if (typeof window === 'undefined') return null;
        const role = getRoleFromPath();
        const userStr = role ? localStorage.getItem(`${role}_user`) : localStorage.getItem('user');
        const finalUserStr = userStr || localStorage.getItem('user');

        if (finalUserStr) {
            try {
                return JSON.parse(finalUserStr);
            } catch (e) {
                return null;
            }
        }
        return null;
    },

    /**
     * Get stored profile data
     */
    getStoredProfile: () => {
        if (typeof window === 'undefined') return null;
        const role = getRoleFromPath();
        const profileStr = role ? localStorage.getItem(`${role}_profile`) : localStorage.getItem('profile');
        const finalProfileStr = profileStr || localStorage.getItem('profile');

        if (finalProfileStr) {
            try {
                return JSON.parse(finalProfileStr);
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
};
