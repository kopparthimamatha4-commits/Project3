import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { DriverSidebar } from './DriverSidebar';
import { DriverHeader } from './DriverHeader';

interface DriverLayoutProps {
    children: React.ReactNode;
}

export const DriverLayout: React.FC<DriverLayoutProps> = ({
    children
}) => {
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        // Responsive sidebar logic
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
            {/* Sidebar Container */}
            <div
                className={`
                    fixed inset-y-0 left-0 z-50 bg-white dark:bg-slate-900 shadow-xl transform transition-all duration-300 ease-in-out
                    lg:relative lg:shadow-none lg:border-r border-slate-200 dark:border-slate-800
                    ${sidebarOpen
                        ? 'translate-x-0 w-64'
                        : '-translate-x-full w-0 lg:w-20 lg:translate-x-0 lg:overflow-visible'
                    }
                `}
            >
                <DriverSidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                    onToggle={handleToggleSidebar}
                />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-300">

                <DriverHeader
                    onMenuClick={handleToggleSidebar}
                    sidebarOpen={sidebarOpen}
                    onProfileClick={() => router.push('/driver/profile')}
                />

                <main className="flex-1 relative w-full h-full overflow-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
};
