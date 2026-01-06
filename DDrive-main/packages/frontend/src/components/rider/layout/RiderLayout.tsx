import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { RiderSidebar } from './RiderSidebar';
import { BottomNav } from './BottomNav';
import { HomeHeader } from '../home/HomeHeader';

interface RiderLayoutProps {
    children: React.ReactNode;
    sidebarOpen?: boolean;
    onToggleSidebar?: () => void;
    disableScroll?: boolean;
    showMenuButton?: boolean;
}

export const RiderLayout: React.FC<RiderLayoutProps> = ({
    children,
    sidebarOpen: externalSidebarOpen,
    onToggleSidebar: externalOnToggleSidebar,
    disableScroll = false,
    showMenuButton = true
}) => {
    const router = useRouter();
    // Internal state for persistence if no external state is provided
    const [internalSidebarOpen, setInternalSidebarOpen] = useState(true);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        try {
            if (typeof window !== 'undefined') {
                const savedState = localStorage.getItem('riderSidebarOpen');
                if (savedState !== null) {
                    setInternalSidebarOpen(savedState === 'true');
                }
            }
        } catch (e) {
            console.warn('LocalStorage access denied', e);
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
            {/* Sidebar Container */}
            <div
                className={`
                    fixed inset-y-0 left-0 z-50 bg-white dark:bg-slate-900 shadow-xl transform transition-all duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-0'}
                    lg:relative lg:shadow-none lg:border-r border-slate-200 dark:border-slate-800 lg:translate-x-0
                    ${isSidebarOpen ? 'lg:w-64' : 'lg:w-20'}
                `}
            >
                <RiderSidebar
                    isOpen={isSidebarOpen}
                    onClose={handleToggleSidebar}
                    onToggle={handleToggleSidebar}
                />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-300">
                {/* Fixed Top Header */}
                <HomeHeader
                    onMenuClick={handleToggleSidebar}
                    sidebarOpen={isSidebarOpen}
                    onProfileClick={() => router.push('/rider/profile')}
                />

                <main className={`flex-1 relative w-full h-full ${disableScroll ? 'overflow-hidden' : 'overflow-y-auto bg-slate-50 dark:bg-slate-950'}`}>
                    {/* Add top padding if menu button is visible to prevent overlap on mobile */}
                    <div className="h-full pb-24 sm:pb-0">
                        {children}
                    </div>
                </main>

                {/* Mobile Bottom Nav */}
                <BottomNav />
            </div>
        </div>
    );
};
