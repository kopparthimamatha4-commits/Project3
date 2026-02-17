import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { RiderSidebar } from './RiderSidebar';
import { BottomNav } from './BottomNav';
import { HomeHeader } from '../home/HomeHeader';
import { RoleGuard } from '@/components/auth/RoleGuard';

interface RiderLayoutProps {
    children: React.ReactNode;
    sidebarOpen?: boolean;
    onToggleSidebar?: () => void;
    disableScroll?: boolean;
    showMenuButton?: boolean;
    showBottomNav?: boolean;
    headerVariant?: 'default' | 'floating';
    showHeader?: boolean;
}


export const RiderLayout: React.FC<RiderLayoutProps> = ({
    children,
    sidebarOpen: externalSidebarOpen,
    onToggleSidebar: externalOnToggleSidebar,
    disableScroll = false,
    showMenuButton = true,
    showBottomNav = true,
    headerVariant = 'default',
    showHeader = true
}) => {
    const router = useRouter();
    // Internal state for persistence if no external state is provided
    const [internalSidebarOpen, setInternalSidebarOpen] = useState(true);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Responsive sidebar logic - Match Driver Layout
        if (typeof window !== 'undefined') {
            // Check local storage first
            const savedState = localStorage.getItem('riderSidebarOpen');
            if (savedState !== null) {
                setInternalSidebarOpen(savedState === 'true');
            }

            // If screen is small, collapse by default
            if (window.innerWidth < 1024) {
                // But wait, Rider sidebar is hidden on mobile anyway. 
                // This logic helps if we switch to mobile view.
            }
        }
    }, []);

    const isSidebarOpen = externalSidebarOpen !== undefined ? externalSidebarOpen : internalSidebarOpen;

    const handleToggleSidebar = () => {
        if (externalOnToggleSidebar) {
            externalOnToggleSidebar();
        } else {
            const newState = !internalSidebarOpen;
            setInternalSidebarOpen(newState);
            try {
                if (typeof window !== 'undefined') {
                    localStorage.setItem('riderSidebarOpen', String(newState));
                }
            } catch (e) {
                console.warn('LocalStorage access denied', e);
            }
        }
    };

    // Prevent hydration mismatch by rendering a consistent state initially or waiting for client
    if (!isClient) return null;

    return (
        <div className="h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
            {/* Sidebar Container - Desktop Only */}
            <div
                className={`
                    hidden lg:block
                    relative z-40 bg-white dark:bg-slate-900 
                    transition-all duration-300 ease-in-out border-r border-slate-200 dark:border-slate-800
                    ${isSidebarOpen ? 'w-64' : 'w-20'}
                `}
            >
                <RiderSidebar onClose={handleToggleSidebar} collapsed={!isSidebarOpen} />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-300">
                {/* Fixed Top Header (Hidden on Mobile) */}
                {showHeader && (
                    <div className="hidden md:block w-full">
                        <HomeHeader
                            onMenuClick={handleToggleSidebar}
                            sidebarOpen={isSidebarOpen}
                            onProfileClick={() => router.push('/rider/profile')}
                            variant={headerVariant}
                        />
                    </div>
                )}

                <main className={`flex-1 relative w-full h-full ${disableScroll ? 'overflow-hidden' : 'overflow-y-auto bg-slate-50 dark:bg-slate-950'}`}>
                    {/* Add top padding if menu button is visible to prevent overlap on mobile */}
                    <div className={`h-full ${showBottomNav ? 'pb-16 sm:pb-0' : ''}`}>
                        <RoleGuard allowedRoles={['rider', 'admin']}>
                            {children}
                        </RoleGuard>
                    </div>
                </main>

                {/* Mobile Bottom Nav */}
                {showBottomNav && <BottomNav />}
            </div>
        </div>
    );
};
