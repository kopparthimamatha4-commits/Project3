<<<<<<< HEAD
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4000/api';

const getHeaders = (isFormData: boolean = false) => {
    const headers: any = {};
    let token = null;
    try {
        token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    } catch (e) {
        // LocalStorage access denied
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }
    return headers;
};

export const api = {
    get: async (url: string) => {
        const res = await fetch(`${API_BASE_URL}${url}`, {
            headers: getHeaders()
        });
        if (!res.ok) {
            const text = await res.text();
            try {
                const json = JSON.parse(text);
                throw new Error(json.error || json.message || text);
            } catch (e) {
                throw new Error(text || 'API Error');
            }
        }
        return res.json();
    },
    post: async (url: string, data: any) => {
        const isFormData = data instanceof FormData;
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'POST',
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        if (!res.ok) {
            const text = await res.text();
            try {
                const json = JSON.parse(text);
                throw new Error(json.error || json.message || text);
            } catch (e) {
                throw new Error(text || 'API Error');
            }
        }
        return res.json();
    },
    put: async (url: string, data: any) => {
        const isFormData = data instanceof FormData;
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'PUT',
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        if (!res.ok) {
            const text = await res.text();
            try {
                const json = JSON.parse(text);
                throw new Error(json.error || json.message || text);
            } catch (e) {
                throw new Error(text || 'API Error');
            }
        }
        return res.json();
    },
    delete: async (url: string) => {
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        if (!res.ok) {
            const text = await res.text();
            try {
                const json = JSON.parse(text);
                throw new Error(json.error || json.message || text);
            } catch (e) {
                throw new Error(text || 'API Error');
            }
        }
=======
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const api = {
    get: async (url: string) => {
        const res = await fetch(`${API_BASE_URL}${url}`);
        return res.json();
    },
    post: async (url: string, data: any) => {
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
>>>>>>> origin/feature/all-ui-updates
        return res.json();
    }
};
