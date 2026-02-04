import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { authService } from '@/services/auth.service';
import { Loader2 } from 'lucide-react';

interface AuthGuardProps {
    children: React.ReactNode;
    allowedRoles?: ('rider' | 'driver' | 'admin')[];
    redirectTo?: string;
}

/**
 * AuthGuard Component
 * Protects routes by checking authentication and role permissions
 * 
 * Usage:
 * <AuthGuard allowedRoles={['rider']}>
 *   <RiderDashboard />
 * </AuthGuard>
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({
    children,
    allowedRoles,
    redirectTo = '/login'
}) => {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                // Check if token exists
                const token = authService.getToken();
                if (!token) {
                    router.replace(redirectTo);
                    return;
                }

                // Get user data
                const user = authService.getStoredUser();
                if (!user) {
                    // Try to fetch from backend
                    try {
                        const response = await authService.getCurrentUser();
                        if (response.success && response.user) {
                            authService.storeAuthData(token, response.user, response.profile);

                            // Check role if specified
                            if (allowedRoles && !allowedRoles.includes(response.user.role)) {
                                // Redirect to appropriate dashboard
                                const dashboardRoutes: Record<string, string> = {
                                    rider: '/rider/dashboard',
                                    driver: '/driver/dashboard',
                                    admin: '/admin'
                                };
                                router.replace(dashboardRoutes[response.user.role] || redirectTo);
                                return;
                            }

                            setIsAuthorized(true);
                        } else {
                            router.replace(redirectTo);
                        }
                    } catch (error) {
                        console.error('Auth check failed:', error);
                        authService.logout();
                        router.replace(redirectTo);
                    }
                } else {
                    // Check role if specified
                    if (allowedRoles && !allowedRoles.includes(user.role)) {
                        // Redirect to appropriate dashboard
                        const dashboardRoutes: Record<string, string> = {
                            rider: '/rider/dashboard',
                            driver: '/driver/dashboard',
                            admin: '/admin'
                        };
                        router.replace(dashboardRoutes[user.role] || redirectTo);
                        return;
                    }

                    setIsAuthorized(true);
                }
            } catch (error) {
                console.error('Auth guard error:', error);
                router.replace(redirectTo);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, [router, allowedRoles, redirectTo]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
                    <p className="text-slate-600 font-medium">Loading...</p>
                </div>
            </div>
        );
    }

    if (!isAuthorized) {
        return null;
    }

    return <>{children}</>;
};

/**
 * Hook to get current user data
 */
export const useAuth = () => {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const storedUser = authService.getStoredUser();
                const storedProfile = localStorage.getItem('profile');

                if (storedUser) {
                    setUser(storedUser);
                    if (storedProfile) {
                        setProfile(JSON.parse(storedProfile));
                    }
                } else {
                    // Fetch from backend
                    const response = await authService.getCurrentUser();
                    if (response.success) {
                        setUser(response.user);
                        setProfile(response.profile);
                        authService.storeAuthData(
                            authService.getToken() || '',
                            response.user,
                            response.profile
                        );
                    }
                }
            } catch (error) {
                console.error('Failed to load user:', error);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const refreshUser = async () => {
        try {
            const response = await authService.getCurrentUser();
            if (response.success) {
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

    return { user, profile, loading, refreshUser };
};
