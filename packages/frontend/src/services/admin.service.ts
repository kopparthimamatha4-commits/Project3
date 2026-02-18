import { api } from './api';

/**
 * Admin Service
 * Handles all admin-related API calls for managing users, drivers, bookings, documents, etc.
 */

// ============================================
// TYPES & INTERFACES
// ============================================

export interface AdminDriver {
    _id: string;
    name: string;
    email: string;
    phone: string;
    role: 'driver';
    onlineStatus: 'online' | 'offline' | 'blocked';
    isVerified: boolean;
    createdAt: string;
    updatedAt: string;
    profile?: {
        profileImage?: string;
        rating?: number;
        currentLocation?: {
            lat: number;
            lng: number;
        };
    };
    vehicle?: {
        model: string;
        plateNumber: string;
        type?: string;
    };
    stats?: {
        trips: number;
        earnings: number;
        rating?: number;
    };
    recentTrips?: any[];
}

export interface AdminRider {
    _id: string;
    name: string;
    email: string;
    phone: string;
    role: 'rider';
    isVerified: boolean;
    createdAt: string;
    updatedAt: string;
    profile?: {
        profileImage?: string;
        rating?: number;
    };
    stats?: {
        trips: number;
        totalSpent: number;
    };
}

export interface AdminTrip {
    _id: string;
    riderId: string;
    driverId: string;
    status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
    pickup: {
        address: string;
        lat: number;
        lng: number;
    };
    dropoff: {
        address: string;
        lat: number;
        lng: number;
    };
    fare: number;
    distance?: number;
    duration?: number;
    createdAt: string;
    updatedAt: string;
    rider?: {
        name: string;
        phone: string;
    };
    driver?: {
        name: string;
        phone: string;
    };
}

export interface AdminDocument {
    _id: string;
    userId: string;
    documentType: string;
    documentUrl: string;
    status: 'pending' | 'verified' | 'rejected';
    rejectionReason?: string;
    createdAt: string;
    updatedAt: string;
    user?: {
        name: string;
        email: string;
        role: string;
    };
}

// ============================================
// DRIVER MANAGEMENT
// ============================================

export const adminService = {
    /**
     * Get all drivers with optional filters
     */
    getDrivers: async (params?: {
        status?: 'online' | 'offline' | 'blocked';
        verification?: 'verified' | 'pending';
        search?: string;
        page?: number;
        limit?: number;
    }): Promise<{ success: boolean; data: AdminDriver[]; total: number }> => {
        const queryParams = new URLSearchParams();

        if (params?.status) queryParams.append('status', params.status);
        if (params?.verification) {
            queryParams.append('isVerified', params.verification === 'verified' ? 'true' : 'false');
        }
        if (params?.search) queryParams.append('search', params.search);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const query = queryParams.toString();
        const response = await api.get(`/admin/users?role=driver${query ? '&' + query : ''}`);

        return {
            success: true,
            data: response.users || [],
            total: response.total || 0
        };
    },

    /**
     * Get single driver by ID with full details
     */
    getDriver: async (driverId: string): Promise<{ success: boolean; data: AdminDriver }> => {
        const response = await api.get(`/admin/users/${driverId}`);
        return {
            success: true,
            data: response.user
        };
    },

    // ============================================
    // RIDER MANAGEMENT
    // ============================================

    /**
     * Get all riders with optional filters
     */
    getRiders: async (params?: {
        verification?: 'verified' | 'pending';
        search?: string;
        page?: number;
        limit?: number;
    }): Promise<{ success: boolean; data: AdminRider[]; total: number }> => {
        const queryParams = new URLSearchParams();

        if (params?.verification) {
            queryParams.append('isVerified', params.verification === 'verified' ? 'true' : 'false');
        }
        if (params?.search) queryParams.append('search', params.search);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const query = queryParams.toString();
        const response = await api.get(`/admin/users?role=rider${query ? '&' + query : ''}`);

        return {
            success: true,
            data: response.users || [],
            total: response.total || 0
        };
    },

    /**
     * Get single rider by ID with full details
     */
    getRider: async (riderId: string): Promise<{ success: boolean; data: AdminRider }> => {
        const response = await api.get(`/admin/users/${riderId}`);
        return {
            success: true,
            data: response.user
        };
    },

    // ============================================
    // TRIP/BOOKING MANAGEMENT
    // ============================================

    /**
     * Get all trips with optional filters
     */
    getTrips: async (params?: {
        status?: string;
        search?: string;
        page?: number;
        limit?: number;
    }): Promise<{ success: boolean; data: AdminTrip[]; total: number }> => {
        const queryParams = new URLSearchParams();

        if (params?.status) queryParams.append('status', params.status);
        if (params?.search) queryParams.append('search', params.search);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const query = queryParams.toString();
        const response = await api.get(`/admin/bookings${query ? '?' + query : ''}`);

        return {
            success: true,
            data: response.bookings || [],
            total: response.total || 0
        };
    },

    /**
     * Get single trip by ID
     */
    getTrip: async (tripId: string): Promise<{ success: boolean; data: AdminTrip }> => {
        const response = await api.get(`/admin/bookings/${tripId}`);
        return {
            success: true,
            data: response.booking
        };
    },

    // ============================================
    // DOCUMENT VERIFICATION
    // ============================================

    /**
     * Get all pending documents for verification
     */
    getPendingDocuments: async (): Promise<{ success: boolean; data: AdminDocument[] }> => {
        const response = await api.get('/admin/documents?status=pending');
        return {
            success: true,
            data: response.documents || []
        };
    },

    /**
     * Verify or reject a document
     */
    verifyDocument: async (
        documentId: string,
        status: 'verified' | 'rejected',
        reason?: string
    ): Promise<{ success: boolean; message: string }> => {
        if (status === 'verified') {
            const response = await api.put(`/admin/documents/${documentId}/verify`, {});
            return {
                success: true,
                message: response.message || 'Document verified successfully'
            };
        } else {
            const response = await api.put(`/admin/documents/${documentId}/reject`, { reason });
            return {
                success: true,
                message: response.message || 'Document rejected'
            };
        }
    },

    // ============================================
    // USER MANAGEMENT
    // ============================================

    /**
     * Block a user
     */
    blockUser: async (userId: string): Promise<{ success: boolean; message: string }> => {
        const response = await api.put(`/admin/users/${userId}/block`, {});
        return {
            success: true,
            message: response.message || 'User blocked successfully'
        };
    },

    /**
     * Unblock a user
     */
    unblockUser: async (userId: string): Promise<{ success: boolean; message: string }> => {
        const response = await api.put(`/admin/users/${userId}/unblock`, {});
        return {
            success: true,
            message: response.message || 'User unblocked successfully'
        };
    },

    /**
     * Delete a user
     */
    deleteUser: async (userId: string): Promise<{ success: boolean; message: string }> => {
        const response = await api.delete(`/admin/users/${userId}`);
        return {
            success: true,
            message: response.message || 'User deleted successfully'
        };
    },

    /**
     * Update user details
     */
    updateUser: async (userId: string, data: any): Promise<{ success: boolean; data: any }> => {
        const response = await api.put(`/admin/users/${userId}`, data);
        return {
            success: true,
            data: response.user
        };
    },

    // ============================================
    // DASHBOARD & ANALYTICS
    // ============================================

    /**
     * Get dashboard statistics
     */
    getDashboardStats: async (): Promise<{ success: boolean; data: any }> => {
        const response = await api.get('/admin/dashboard/stats');
        return {
            success: true,
            data: response.stats || {}
        };
    },

    // ============================================
    // TRANSACTIONS
    // ============================================

    /**
     * Get all transactions
     */
    getTransactions: async (params?: {
        page?: number;
        limit?: number;
    }): Promise<{ success: boolean; data: any[]; total: number }> => {
        const queryParams = new URLSearchParams();

        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const query = queryParams.toString();
        const response = await api.get(`/admin/transactions${query ? '?' + query : ''}`);

        return {
            success: true,
            data: response.transactions || [],
            total: response.total || 0
        };
    },
};
