export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const api = {
    get: async (url: string) => {
        const res = await fetch(`${API_BASE_URL}${url}`);
        return res.json();
    },
    post: async (url: string, data: any) => {
        const isFormData = data instanceof FormData;
        const headers: any = {};
        if (!isFormData) {
            headers['Content-Type'] = 'application/json';
        }
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'POST',
            headers: headers,
            body: isFormData ? data : JSON.stringify(data),
        });
        return res.json();
    },
    put: async (url: string, data: any) => {
        const isFormData = data instanceof FormData;
        const headers: any = {};
        if (!isFormData) {
            headers['Content-Type'] = 'application/json';
        }

        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'PUT',
            headers: headers,
            body: isFormData ? data : JSON.stringify(data),
        });
        return res.json();
    },
    delete: async (url: string) => {
        const res = await fetch(`${API_BASE_URL}${url}`, {
            method: 'DELETE',
        });
        return res.json();
    }
};
