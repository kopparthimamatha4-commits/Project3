import { useState, useEffect } from 'react';

export function useAuth() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check auth status
        setLoading(false);
    }, []);

    const login = async (credentials: any) => {
        console.log('Logging in', credentials);
    };

    const logout = () => {
        console.log('Logging out');
    };

    return { user, loading, login, logout };
}
