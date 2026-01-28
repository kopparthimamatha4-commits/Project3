// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Generic API request handler
async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
}

// User API
export const userApi = {
    getProfile: (userId: string) =>
        apiRequest(`/users/${userId}/profile`),

    updateProfile: (userId: string, data: any) =>
        apiRequest(`/users/${userId}/profile`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    addSavedPlace: (userId: string, place: { name: string; address: string; type: string }) =>
        apiRequest(`/users/${userId}/saved-places`, {
            method: 'POST',
            body: JSON.stringify(place),
        }),

    removeSavedPlace: (userId: string, placeId: string) =>
        apiRequest(`/users/${userId}/saved-places/${placeId}`, {
            method: 'DELETE',
        }),

    addPaymentMethod: (userId: string, method: { type: string; name: string; detail: string }) =>
        apiRequest(`/users/${userId}/payment-methods`, {
            method: 'POST',
            body: JSON.stringify(method),
        }),

    removePaymentMethod: (userId: string, methodId: string) =>
        apiRequest(`/users/${userId}/payment-methods/${methodId}`, {
            method: 'DELETE',
        }),

    addMoneyToWallet: (userId: string, amount: number) =>
        apiRequest(`/users/${userId}/wallet/add`, {
            method: 'POST',
            body: JSON.stringify({ amount }),
        }),
};

// Trip API
export const tripApi = {
    createTrip: (tripData: any) =>
        apiRequest('/trips', {
            method: 'POST',
            body: JSON.stringify(tripData),
        }),

    getTripById: (tripId: string) =>
        apiRequest(`/trips/${tripId}`),

    getRiderTrips: (riderId: string) =>
        apiRequest(`/trips/rider/${riderId}`),

    updateTripStatus: (tripId: string, status: string) =>
        apiRequest(`/trips/${tripId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status }),
        }),

    cancelTrip: (tripId: string) =>
        apiRequest(`/trips/${tripId}/cancel`, {
            method: 'POST',
        }),

    rateTrip: (tripId: string, rating: number) =>
        apiRequest(`/trips/${tripId}/rate`, {
            method: 'POST',
            body: JSON.stringify({ rating }),
        }),

    getNearbyDrivers: (lat: number, lng: number) =>
        apiRequest(`/trips/drivers/nearby?lat=${lat}&lng=${lng}`),

    getUserTransactions: (userId: string) =>
        apiRequest(`/trips/transactions/user/${userId}`),

    getTransactionById: (txId: string) =>
        apiRequest(`/trips/transactions/${txId}`),
};
