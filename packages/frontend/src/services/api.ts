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
        if (!res.ok) throw new Error(await res.text() || 'API Error');
        return res.json();
    },
    post: async (url: string, data: any) => {
        const isFormData = data instanceof FormData;
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'POST',
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        if (!res.ok) throw new Error(await res.text() || 'API Error');
        return res.json();
    },
    put: async (url: string, data: any) => {
        const isFormData = data instanceof FormData;
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'PUT',
            headers: getHeaders(isFormData),
            body: isFormData ? data : JSON.stringify(data),
        });
        if (!res.ok) throw new Error(await res.text() || 'API Error');
        return res.json();
    },
    delete: async (url: string) => {
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        if (!res.ok) throw new Error(await res.text() || 'API Error');
        return res.json();
    }
};
