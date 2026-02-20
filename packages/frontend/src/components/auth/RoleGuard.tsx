import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';

interface RoleGuardProps {
    children: React.ReactNode;
    allowedRoles: ('rider' | 'driver' | 'admin')[];
}

export const RoleGuard: React.FC<RoleGuardProps> = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                // Not logged in, redirect to login
                const isAuthPath = router.pathname.startsWith('/admin') ? '/admin/login' : '/login';
                router.push(isAuthPath);
            } else if (!allowedRoles.includes(user.role)) {
                // Wrong role, redirect to correct dashboard
                const dashboardRoutes = {
                    rider: '/rider/dashboard',
                    driver: '/driver/dashboard',
                    admin: '/admin'
                };
                router.push(dashboardRoutes[user.role as keyof typeof dashboardRoutes] || '/');
            }
        }
    }, [user, loading, allowedRoles, router]);

    if (loading || !user || !allowedRoles.includes(user.role)) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
                <Loader2 size={40} className="animate-spin text-blue-600 dark:text-blue-400 mb-4" />
                <p className="text-slate-500 font-medium">Verifying Access...</p>
            </div>
        );
    }

    return <>{children}</>;
};
