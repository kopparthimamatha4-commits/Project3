import { useState, useEffect } from 'react';
import {
    dashboardAPI,
    notificationsAPI,
    ridesAPI,
    profileAPI,
    walletAPI,
    supportAPI,
    settingsAPI,
    handleAPIError
} from '@/lib/api/rider.api';

// ==================== DASHBOARD HOOK ====================
export const useDashboard = (userId: string) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);
                const response = await dashboardAPI.getDashboard(userId);
                setData(response.data.data);
                setError(null);
            } catch (err) {
                const errorData = handleAPIError(err);
                setError(errorData.message);
            } finally {
                setLoading(false);
            }
        };

        if (userId) {
            fetchDashboard();
        }
    }, [userId]);

    return { data, loading, error };
};

// ==================== NOTIFICATIONS HOOK ====================
export const useNotifications = (userId: string) => {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const response = await notificationsAPI.getAll(userId);
            setNotifications(response.data.data);
            setError(null);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchNotifications();
        }
    }, [userId]);

    const markAsRead = async (id: string) => {
        try {
            await notificationsAPI.markAsRead(id);
            setNotifications(notifications.map(n =>
                n.id === id ? { ...n, read: true } : n
            ));
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        }
    };

    const deleteNotification = async (id: string) => {
        try {
            await notificationsAPI.delete(id);
            setNotifications(notifications.filter(n => n.id !== id));
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        }
    };

    return {
        notifications,
        loading,
        error,
        markAsRead,
        deleteNotification,
        refresh: fetchNotifications
    };
};

// ==================== RIDES HOOK ====================
export const useRides = (userId: string, status?: string) => {
    const [rides, setRides] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRides = async () => {
        try {
            setLoading(true);
            const response = await ridesAPI.getAll(userId, status);
            setRides(response.data.data);
            setError(null);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchRides();
        }
    }, [userId, status]);

    const rateRide = async (id: string, rating: number, feedback?: string) => {
        try {
            await ridesAPI.rate(id, rating, feedback);
            setRides(rides.map(r =>
                r.id === id ? { ...r, rated: true, rating, feedback } : r
            ));
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        }
    };

    const cancelRide = async (id: string, reason: string) => {
        try {
            await ridesAPI.cancel(id, reason);
            setRides(rides.map(r =>
                r.id === id ? { ...r, status: 'cancelled', cancellationReason: reason } : r
            ));
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        }
    };

    return {
        rides,
        loading,
        error,
        rateRide,
        cancelRide,
        refresh: fetchRides
    };
};

// ==================== RIDE DETAIL HOOK ====================
export const useRideDetail = (rideId: string) => {
    const [ride, setRide] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRide = async () => {
            try {
                setLoading(true);
                const response = await ridesAPI.getById(rideId);
                setRide(response.data.data);
                setError(null);
            } catch (err) {
                const errorData = handleAPIError(err);
                setError(errorData.message);
            } finally {
                setLoading(false);
            }
        };

        if (rideId) {
            fetchRide();
        }
    }, [rideId]);

    return { ride, loading, error };
};

// ==================== PROFILE HOOK ====================
export const useProfile = (userId: string) => {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await profileAPI.get(userId);
            setProfile(response.data.data);
            setError(null);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchProfile();
        }
    }, [userId]);

    const updateProfile = async (data: { name: string; email: string; phone: string }) => {
        try {
            const response = await profileAPI.update(userId, data);
            setProfile(response.data.data);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    const addPlace = async (place: { label: string; address: string; coords: any }) => {
        try {
            const response = await profileAPI.addPlace(userId, place);
            setProfile({
                ...profile,
                savedPlaces: [...profile.savedPlaces, response.data.data]
            });
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    const updatePlace = async (placeId: string, place: { label: string; address: string; coords: any }) => {
        try {
            const response = await profileAPI.updatePlace(userId, placeId, place);
            setProfile({
                ...profile,
                savedPlaces: profile.savedPlaces.map((p: any) =>
                    p.id === placeId ? response.data.data : p
                )
            });
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    const deletePlace = async (placeId: string) => {
        try {
            await profileAPI.deletePlace(userId, placeId);
            setProfile({
                ...profile,
                savedPlaces: profile.savedPlaces.filter((p: any) => p.id !== placeId)
            });
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    return {
        profile,
        loading,
        error,
        updateProfile,
        addPlace,
        updatePlace,
        deletePlace,
        refresh: fetchProfile
    };
};

// ==================== WALLET HOOK ====================
export const useWallet = (userId: string) => {
    const [wallet, setWallet] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchWallet = async () => {
        try {
            setLoading(true);
            const response = await walletAPI.get(userId);
            setWallet(response.data.data);
            setError(null);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchWallet();
        }
    }, [userId]);

    const addMoney = async (amount: number, method: string) => {
        try {
            const response = await walletAPI.addMoney(userId, amount, method);
            setWallet(response.data.data);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    return {
        wallet,
        loading,
        error,
        addMoney,
        refresh: fetchWallet
    };
};

// ==================== SUPPORT HOOK ====================
export const useSupport = (userId: string) => {
    const [tickets, setTickets] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const response = await supportAPI.getTickets(userId);
            setTickets(response.data.data);
            setError(null);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchTickets();
        }
    }, [userId]);

    const submitTicket = async (ticket: { category: string; subject: string; message: string }) => {
        try {
            const response = await supportAPI.submitTicket(userId, ticket);
            setTickets([response.data.data, ...tickets]);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    return {
        tickets,
        loading,
        error,
        submitTicket,
        refresh: fetchTickets
    };
};

// ==================== SETTINGS HOOK ====================
export const useSettings = (userId: string) => {
    const [settings, setSettings] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSettings = async () => {
        try {
            setLoading(true);
            const response = await settingsAPI.get(userId);
            setSettings(response.data.data);
            setError(null);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userId) {
            fetchSettings();
        }
    }, [userId]);

    const updateSettings = async (newSettings: any) => {
        try {
            const response = await settingsAPI.update(userId, newSettings);
            setSettings(response.data.data);
        } catch (err) {
            const errorData = handleAPIError(err);
            setError(errorData.message);
            throw err;
        }
    };

    return {
        settings,
        loading,
        error,
        updateSettings,
        refresh: fetchSettings
    };
};
