import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, Clock, CreditCard, Settings, HelpCircle, LogOut, User, Bell, PanelLeft, PanelLeftClose } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface RiderSidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
    onToggle?: () => void;
}

export const RiderSidebar: React.FC<RiderSidebarProps> = ({ isOpen = true, onClose, onToggle }) => {
    const router = useRouter();
    const { logout } = useAuth();

    const menuItems = [
        { icon: Home, label: 'Home', href: '/rider/dashboard' },
        { icon: Bell, label: 'Notifications', href: '/rider/notifications' },
        { icon: Clock, label: 'My Rides', href: '/rider/rides' },
        { icon: User, label: 'Profile', href: '/rider/profile' },
        { icon: CreditCard, label: 'Wallet', href: '/rider/wallet' },
        { icon: HelpCircle, label: 'Help & Support', href: '/rider/help' },
        { icon: Settings, label: 'Settings', href: '/rider/settings' },
    ];

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300">
            {/* Header with Toggle */}
            <div className={`h-16 flex items-center ${isOpen ? 'justify-between px-6' : 'justify-center'} border-b border-slate-200 dark:border-slate-800`}>
                {isOpen && (
                    <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                        <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-8 w-auto object-contain dark:brightness-0 dark:invert" />
                    </div>
                )}

                <button
                    onClick={onToggle}
                    className={`p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors ${!isOpen && 'mx-auto'} hidden lg:block`}
                >
                    {isOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
                </button>
                {/* Mobile Close Button - Only show on mobile when open */}
                <button
                    onClick={onClose}
                    className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                    <PanelLeftClose className="w-5 h-5" />
                </button>
            </div>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                <nav className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.href;
                        const handleItemClick = () => {
                            // Only close on mobile (lg breakpoint is 1024px)
                            if (window.innerWidth < 1024 && onClose) {
                                onClose();
                            }
                        };
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={handleItemClick}
                                title={!isOpen ? item.label : ''}
                                className={`
                                    flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded-lg border border-transparent whitespace-nowrap
                                    ${isActive
                                        ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-200 dark:hover:border-blue-800 hover:text-slate-900 dark:hover:text-white'}
                                    ${!isOpen ? 'justify-center px-0' : ''}
                                `}
                            >
                                <item.icon
                                    size={18}
                                    strokeWidth={2}
                                    className={`shrink-0 ${isActive ? '' : 'text-slate-500 dark:text-slate-400'}`}
                                />
                                {isOpen && <span>{item.label}</span>}
                            </Link>
                        );
                    })}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        title={!isOpen ? "Log Out" : ''}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50/50 dark:hover:bg-red-900/10 hover:border-red-200 dark:hover:border-red-800 hover:text-red-600 dark:hover:text-red-400 transition-all rounded-lg border border-transparent whitespace-nowrap ${!isOpen ? 'justify-center px-0' : ''}`}
                    >
                        <LogOut size={18} strokeWidth={2} className="shrink-0" />
                        {isOpen && <span>Log Out</span>}
                    </button>
                </nav>
            </div>

            {/* Footer */}
            {isOpen && (
                <div className="p-3 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-center">
                        <p className="text-xs text-slate-400 dark:text-slate-500">v1.0.0</p>
                    </div>
                </div>
            )}
        </div>
    );
};
