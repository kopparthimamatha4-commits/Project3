<<<<<<< HEAD
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '@/services/auth.service';
import { useRouter } from 'next/router';

interface AuthContextType {
    user: any;
    profile: any;
    loading: boolean;
    setUser: (user: any) => void;
    setProfile: (profile: any) => void;
    logout: () => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const loadUser = async () => {
            try {
                // Check if token exists
                const token = authService.getToken();
                if (!token) {
                    setLoading(false);
                    return;
                }

                // Try to get from localStorage first
                const storedUser = authService.getStoredUser();
                const storedProfile = localStorage.getItem('profile');

                if (storedUser) {
                    setUser(storedUser);
                    if (storedProfile) {
                        try {
                            setProfile(JSON.parse(storedProfile));
                        } catch (e) {
                            console.error('Failed to parse profile:', e);
                        }
                    }
                    setLoading(false);

                    // Fetch fresh data in background
                    try {
                        const response = await authService.getCurrentUser();
                        if (response.success && response.user) {
                            setUser(response.user);
                            setProfile(response.profile);
                            authService.storeAuthData(token, response.user, response.profile);
                        }
                    } catch (error) {
                        console.error('Background user fetch failed:', error);
                    }
                } else {
                    // Fetch from backend
                    try {
                        const response = await authService.getCurrentUser();
                        if (response.success && response.user) {
                            setUser(response.user);
                            setProfile(response.profile);
                            authService.storeAuthData(token, response.user, response.profile);
                        } else {
                            // Invalid token, clear and redirect
                            authService.logout();
                        }
                    } catch (error) {
                        console.error('User fetch failed:', error);
                        authService.logout();
                    }
                    setLoading(false);
                }
            } catch (error) {
                console.error('Auth initialization error:', error);
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const logout = () => {
        authService.logout();
        setUser(null);
        setProfile(null);
        router.push('/login');
    };

    const refreshUser = async () => {
        try {
            const response = await authService.getCurrentUser();
            if (response.success && response.user) {
                setUser(response.user);
                setProfile(response.profile);
                authService.storeAuthData(
                    authService.getToken() || '',
                    response.user,
                    response.profile
                );
            }
        } catch (error) {
            console.error('Failed to refresh user:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, profile, setUser, setProfile, logout, loading, refreshUser }}>
=======
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext<any>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState(null);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
>>>>>>> origin/feature/all-ui-updates
            {children}
        </AuthContext.Provider>
    );
};

<<<<<<< HEAD
// Hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
=======
export const useAuthContext = () => useContext(AuthContext);
>>>>>>> origin/feature/all-ui-updates
