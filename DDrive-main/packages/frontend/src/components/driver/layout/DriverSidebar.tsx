import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { LayoutDashboard, Wallet, User, Car, FileText, Settings, HelpCircle, LogOut, Bell, Clock } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';

interface DriverSidebarProps {
    onClose?: () => void;
}

export const DriverSidebar: React.FC<DriverSidebarProps> = ({ onClose }) => {
    const router = useRouter();
    const { logout } = useAuthContext();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Home', href: '/driver/dashboard' },
        { icon: Bell, label: 'Notifications', href: '/driver/notifications' },
        { icon: Clock, label: 'Trip History', href: '/driver/trips' },
        { icon: Wallet, label: 'Earnings', href: '/driver/earnings' },
        { icon: FileText, label: 'Documents', href: '/driver/documents' },
        { icon: HelpCircle, label: 'Help & Support', href: '/driver/help' },
        { icon: Settings, label: 'Settings', href: '/driver/settings' },
    ];

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
            {/* Menu */}
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="px-3 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onClose}
                                className={`
                                    flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded-lg border border-transparent
                                    ${isActive
                                        ? 'bg-emerald-800 dark:bg-emerald-700 text-white'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 hover:text-slate-900 dark:hover:text-white'}
                                `}
                            >
                                <item.icon
                                    size={18}
                                    strokeWidth={2}
                                    className={isActive ? '' : 'text-slate-500 dark:text-slate-400'}
                                />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50/50 dark:hover:bg-red-900/10 hover:border-red-200 dark:hover:border-red-800 hover:text-red-600 dark:hover:text-red-400 transition-all rounded-lg border border-transparent"
                    >
                        <LogOut size={18} strokeWidth={2} />
                        <span>Log Out</span>
                    </button>
                </nav>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center">
                    <p className="text-xs text-slate-400 dark:text-slate-500">v1.0.0</p>
                </div>
            </div>
        </div>
    );
};
