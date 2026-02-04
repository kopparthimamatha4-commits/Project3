import { api } from './api';

export interface Earning {
    _id: string;
    driverId: string;
    bookingId: string;
    amount: number;
    commission: number;
    netAmount: number;
    paymentMethod: 'cash' | 'card' | 'wallet';
    status: 'pending' | 'paid' | 'processing';
    paidAt?: Date;
    createdAt: Date;
}

export interface EarningsSummary {
    today: {
        total: number;
        trips: number;
        commission: number;
        net: number;
    };
    week: {
        total: number;
        trips: number;
        commission: number;
        net: number;
    };
    month: {
        total: number;
        trips: number;
        commission: number;
        net: number;
    };
    lifetime: {
        total: number;
        trips: number;
        commission: number;
        net: number;
    };
}

export const earningsService = {
    /**
     * Get all earnings
     */
    getEarnings: async (params?: {
        limit?: number;
        page?: number;
        status?: string;
        startDate?: string;
        endDate?: string;
    }): Promise<{ success: boolean; earnings: Earning[]; total: number }> => {
        const queryParams = new URLSearchParams();
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.status) queryParams.append('status', params.status);
        if (params?.startDate) queryParams.append('startDate', params.startDate);
        if (params?.endDate) queryParams.append('endDate', params.endDate);

        const query = queryParams.toString();
        return await api.get(`/driver/earnings${query ? '?' + query : ''}`);
    },

    /**
     * Get earnings summary
     */
    getEarningsSummary: async (): Promise<{ success: boolean; summary: EarningsSummary }> => {
        return await api.get('/driver/earnings/summary');
    },

    /**
     * Get earnings by date range
     */
    getEarningsByDateRange: async (startDate: string, endDate: string): Promise<{
        success: boolean;
        earnings: Earning[];
        total: number;
        commission: number;
        net: number;
    }> => {
        return await api.get(`/driver/earnings/range?startDate=${startDate}&endDate=${endDate}`);
    },

    /**
     * Get today's earnings
     */
    getTodayEarnings: async (): Promise<{
        success: boolean;
        earnings: Earning[];
        total: number;
        trips: number;
    }> => {
        return await api.get('/driver/earnings/today');
    },

    /**
     * Get weekly earnings chart data
     */
    getWeeklyEarnings: async (): Promise<{
        success: boolean;
        data: Array<{ date: string; amount: number; trips: number }>;
    }> => {
        return await api.get('/driver/earnings/weekly');
    },

    /**
     * Get monthly earnings chart data
     */
    getMonthlyEarnings: async (): Promise<{
        success: boolean;
        data: Array<{ date: string; amount: number; trips: number }>;
    }> => {
        return await api.get('/driver/earnings/monthly');
    },

    /**
     * Request payout
     */
    requestPayout: async (amount: number, method: 'bank' | 'upi'): Promise<{
        success: boolean;
        message: string;
        payoutId: string;
    }> => {
        return await api.post('/driver/earnings/payout', { amount, method });
    }
};
