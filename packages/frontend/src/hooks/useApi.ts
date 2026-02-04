import { useState, useEffect, useCallback } from 'react';
import { profileService, RiderProfile, DriverProfile } from '@/services/profile.service';
import { vehicleService, Vehicle } from '@/services/vehicle.service';
import { documentService, Document } from '@/services/document.service';
import { bookingService, Booking } from '@/services/booking.service';
import { earningsService, Earning, EarningsSummary } from '@/services/earnings.service';
import { locationService, SavedLocation } from '@/services/location.service';
import { notificationService, Notification } from '@/services/notification.service';

/**
 * Hook for fetching rider profile
 */
export const useRiderProfile = () => {
    const [profile, setProfile] = useState<RiderProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await profileService.getRiderProfile();
            if (response.success) {
                setProfile(response.profile);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load profile');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    return { profile, loading, error, refetch: fetchProfile };
};

/**
 * Hook for fetching driver profile
 */
export const useDriverProfile = () => {
    const [profile, setProfile] = useState<DriverProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await profileService.getDriverProfile();
            if (response.success) {
                setProfile(response.profile);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load profile');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    return { profile, loading, error, refetch: fetchProfile };
};

/**
 * Hook for fetching vehicles
 */
export const useVehicles = () => {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchVehicles = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await vehicleService.getVehicles();
            if (response.success) {
                setVehicles(response.vehicles);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load vehicles');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchVehicles();
    }, [fetchVehicles]);

    return { vehicles, loading, error, refetch: fetchVehicles };
};

/**
 * Hook for fetching documents
 */
export const useDocuments = () => {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDocuments = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await documentService.getDocuments();
            if (response.success) {
                setDocuments(response.documents);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load documents');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDocuments();
    }, [fetchDocuments]);

    return { documents, loading, error, refetch: fetchDocuments };
};

/**
 * Hook for fetching bookings
 */
export const useBookings = (params?: { status?: string; limit?: number; page?: number }) => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchBookings = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await bookingService.getBookings(params);
            if (response.success) {
                setBookings(response.bookings);
                setTotal(response.total);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load bookings');
        } finally {
            setLoading(false);
        }
    }, [params]);

    useEffect(() => {
        fetchBookings();
    }, [fetchBookings]);

    return { bookings, total, loading, error, refetch: fetchBookings };
};

/**
 * Hook for fetching booking history
 */
export const useBookingHistory = (params?: { limit?: number; page?: number }) => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchHistory = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await bookingService.getBookingHistory(params);
            if (response.success) {
                setBookings(response.bookings);
                setTotal(response.total);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load booking history');
        } finally {
            setLoading(false);
        }
    }, [params]);

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    return { bookings, total, loading, error, refetch: fetchHistory };
};

/**
 * Hook for fetching earnings
 */
export const useEarnings = (params?: { limit?: number; page?: number; status?: string }) => {
    const [earnings, setEarnings] = useState<Earning[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchEarnings = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await earningsService.getEarnings(params);
            if (response.success) {
                setEarnings(response.earnings);
                setTotal(response.total);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load earnings');
        } finally {
            setLoading(false);
        }
    }, [params]);

    useEffect(() => {
        fetchEarnings();
    }, [fetchEarnings]);

    return { earnings, total, loading, error, refetch: fetchEarnings };
};

/**
 * Hook for fetching earnings summary
 */
export const useEarningsSummary = () => {
    const [summary, setSummary] = useState<EarningsSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSummary = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await earningsService.getEarningsSummary();
            if (response.success) {
                setSummary(response.summary);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load earnings summary');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSummary();
    }, [fetchSummary]);

    return { summary, loading, error, refetch: fetchSummary };
};

/**
 * Hook for fetching saved locations
 */
export const useSavedLocations = () => {
    const [locations, setLocations] = useState<SavedLocation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchLocations = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await locationService.getSavedLocations();
            if (response.success) {
                setLocations(response.locations);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load saved locations');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLocations();
    }, [fetchLocations]);

    return { locations, loading, error, refetch: fetchLocations };
};

/**
 * Hook for fetching notifications
 */
export const useNotifications = (params?: { limit?: number; page?: number; unreadOnly?: boolean }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [total, setTotal] = useState(0);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNotifications = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await notificationService.getNotifications(params);
            if (response.success) {
                setNotifications(response.notifications);
                setTotal(response.total);
                setUnreadCount(response.unreadCount);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load notifications');
        } finally {
            setLoading(false);
        }
    }, [params]);

    useEffect(() => {
        fetchNotifications();
    }, [fetchNotifications]);

    return { notifications, total, unreadCount, loading, error, refetch: fetchNotifications };
};

/**
 * Hook for fetching active booking
 */
export const useActiveBooking = () => {
    const [booking, setBooking] = useState<Booking | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchActiveBooking = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await bookingService.getActiveBooking();
            if (response.success) {
                setBooking(response.booking);
            }
        } catch (err: any) {
            setError(err.message || 'Failed to load active booking');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchActiveBooking();
    }, [fetchActiveBooking]);

    return { booking, loading, error, refetch: fetchActiveBooking };
};
