import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { DriverSidebar } from './DriverSidebar';
import { DriverHeader } from './DriverHeader';

interface DriverLayoutProps {
    children: React.ReactNode;
    disableScroll?: boolean;
}

export const DriverLayout: React.FC<DriverLayoutProps> = ({
    children,
    disableScroll = false
}) => {
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Responsive sidebar logic could go here
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
    }, []);

    const handleToggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    if (!isClient) return null;

    return (
        <div className="h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">
            {/* Sidebar Container - Desktop Only */}
            <div
                className={`
                    hidden lg:block
                    relative z-40 bg-white dark:bg-slate-900 
                    transition-all duration-300 ease-in-out border-r border-slate-200 dark:border-slate-800
                    ${sidebarOpen ? 'w-64' : 'w-20'}
                `}
            >
                <DriverSidebar onClose={() => setSidebarOpen(!sidebarOpen)} collapsed={!sidebarOpen} />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-300">

                <DriverHeader
                    onMenuClick={handleToggleSidebar}
                    sidebarOpen={sidebarOpen}
                    onProfileClick={() => router.push('/driver/profile')}
                />

                <main className={`flex-1 relative w-full h-full ${disableScroll ? 'overflow-hidden' : 'overflow-y-auto bg-slate-50 dark:bg-slate-950'}`}>
                    {children}
                </main>
            </div>
        </div>
    );
};
