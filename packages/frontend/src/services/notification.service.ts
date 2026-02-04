import { api } from './api';

export interface Notification {
    _id: string;
    userId: string;
    type: 'booking' | 'payment' | 'document' | 'system' | 'promotion';
    title: string;
    message: string;
    data?: any;
    isRead: boolean;
    createdAt: Date;
}

export const notificationService = {
    /**
     * Get all notifications
     */
    getNotifications: async (params?: {
        limit?: number;
        page?: number;
        unreadOnly?: boolean;
    }): Promise<{ success: boolean; notifications: Notification[]; total: number; unreadCount: number }> => {
        const queryParams = new URLSearchParams();
        if (params?.limit) queryParams.append('limit', params.limit.toString());
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.unreadOnly) queryParams.append('unreadOnly', 'true');

        const query = queryParams.toString();
        return await api.get(`/notifications${query ? '?' + query : ''}`);
    },

    /**
     * Get unread notification count
     */
    getUnreadCount: async (): Promise<{ success: boolean; count: number }> => {
        return await api.get('/notifications/unread-count');
    },

    /**
     * Mark notification as read
     */
    markAsRead: async (notificationId: string): Promise<{ success: boolean }> => {
        return await api.put(`/notifications/${notificationId}/read`, {});
    },

    /**
     * Mark all notifications as read
     */
    markAllAsRead: async (): Promise<{ success: boolean; message: string }> => {
        return await api.put('/notifications/read-all', {});
    },

    /**
     * Delete notification
     */
    deleteNotification: async (notificationId: string): Promise<{ success: boolean; message: string }> => {
        return await api.delete(`/notifications/${notificationId}`);
    },

    /**
     * Delete all notifications
     */
    deleteAllNotifications: async (): Promise<{ success: boolean; message: string }> => {
        return await api.delete('/notifications/all');
    },

    /**
     * Get notifications by type
     */
    getNotificationsByType: async (type: string): Promise<{ success: boolean; notifications: Notification[] }> => {
        return await api.get(`/notifications/type/${type}`);
    },

    /**
     * Subscribe to push notifications
     */
    subscribeToPush: async (subscription: any): Promise<{ success: boolean; message: string }> => {
        return await api.post('/notifications/subscribe', { subscription });
    },

    /**
     * Unsubscribe from push notifications
     */
    unsubscribeFromPush: async (): Promise<{ success: boolean; message: string }> => {
        return await api.post('/notifications/unsubscribe', {});
    }
};
