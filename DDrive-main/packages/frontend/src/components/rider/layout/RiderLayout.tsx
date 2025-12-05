import React, { useState, useEffect } from 'react';
import { RiderSidebar } from './RiderSidebar';
import { Menu } from 'lucide-react';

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
        <div className="h-screen w-screen overflow-hidden bg-slate-50 flex">
            {/* Sidebar Container */}
            <div
                className={`
                    fixed inset-y-0 left-0 z-50 bg-white shadow-xl transform transition-all duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-0'}
                    lg:relative lg:shadow-none lg:border-r border-slate-200
                    ${isSidebarOpen ? 'lg:w-64 lg:translate-x-0' : 'lg:w-0 lg:-translate-x-full lg:overflow-hidden'}
                `}
            >
                <RiderSidebar onClose={handleToggleSidebar} />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative overflow-hidden transition-all duration-300">
                {/* Menu Button (Visible when sidebar is closed) */}
                {!isSidebarOpen && showMenuButton && (
                    <div className="absolute top-4 left-4 z-40">
                        <button
                            onClick={handleToggleSidebar}
                            className="p-3 bg-white text-slate-900 rounded-full shadow-lg hover:bg-slate-50 transition-all hover:scale-105 active:scale-95"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                )}

                <main className={`flex-1 relative w-full h-full ${disableScroll ? 'overflow-hidden' : 'overflow-y-auto bg-slate-50'}`}>
                    {/* Add top padding if menu button is visible to prevent overlap */}
                    <div className={`${!isSidebarOpen && showMenuButton ? 'pt-16' : ''} h-full`}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
