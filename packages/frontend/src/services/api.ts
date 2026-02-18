export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:4001/api';

const getRoleFromPath = () => {
    if (typeof window === 'undefined') return null;
    const path = window.location.pathname;
    if (path.startsWith('/driver')) return 'driver';
    if (path.startsWith('/rider')) return 'rider';
    if (path.startsWith('/admin')) return 'admin';
    return null;
};

const handleUnauthorized = () => {
    if (typeof window !== 'undefined') {
        const role = getRoleFromPath();
        if (role) {
            localStorage.removeItem(`${role}_token`);
            localStorage.removeItem(`${role}_user`);
            localStorage.removeItem(`${role}_profile`);
        }
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('profile');

        const path = window.location.pathname;
        if (!path.includes('/login')) {
            const loginPath = path.startsWith('/admin') ? '/admin/login' : '/login';
            window.location.href = loginPath;
        }
    }
};

const getHeaders = (isFormData: boolean = false) => {
    const headers: any = {};
    let token = null;
    try {
        if (typeof window !== 'undefined') {
            const role = getRoleFromPath();
            if (role) {
                token = localStorage.getItem(`${role}_token`);
            }
            if (!token) {
                token = localStorage.getItem('token');
            }
        }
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
        const headers = getHeaders();
        // console.log(`[API] GET ${url}`, headers);
        const res = await fetch(`${API_BASE_URL}${url}`, {
            headers
        });
        if (res.status === 401) {
            handleUnauthorized();
            throw new Error('Unauthorized');
        }
        if (!res.ok) {
            const text = await res.text();
            try {
                const json = JSON.parse(text);
                throw new Error(json.error || json.message || text);
            } catch (e: any) {
                throw new Error(e.message || text || 'API Error');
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
        if (res.status === 401) {
            handleUnauthorized();
        }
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
        if (res.status === 401) {
            handleUnauthorized();
        }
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
        if (res.status === 401) {
            handleUnauthorized();
        }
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
    }
};
