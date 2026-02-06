
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    LayoutDashboard,
    Users,
    CarFront,
    Map,
    Wallet,
    Settings,
    LogOut,
    PanelLeftClose,
    PanelLeft,
} from 'lucide-react';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';
import { useAuth } from '@/context/AuthContext';

interface AdminSidebarProps {
    isOpen?: boolean;
    toggleSidebar?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen = true, toggleSidebar }) => {
    const router = useRouter();
    const { logout } = useAuth();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
        { icon: CarFront, label: 'Drivers', href: '/admin/drivers' },
        { icon: Users, label: 'Riders', href: '/admin/users' },
        { icon: Map, label: 'Trips', href: '/admin/bookings' },
        { icon: Wallet, label: 'Financials', href: '/admin/financials' },
        { icon: Settings, label: 'Settings', href: '/admin/settings' },
    ];

    const isActive = (path: string) => router.pathname === path || (path !== '/admin' && router.pathname.startsWith(path));

    return (
        <aside className={`fixed left-0 top-0 h-screen bg-white dark:bg-slate-900 transition-all duration-300 z-[60] flex flex-col border-r border-slate-200 dark:border-slate-800 ${isOpen ? 'w-64' : 'w-20'}`}>
            {/* Header with Toggle */}
            <div className={`h-16 flex items-center ${isOpen ? 'justify-between px-6' : 'justify-center'} border-b border-slate-200 dark:border-slate-800`}>
                {isOpen && (
                    <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                        <img src="/logo.png" alt="D-Drive" className="h-12 w-auto object-contain dark:brightness-0 dark:invert" />
                    </div>
                )}

                <button
                    onClick={toggleSidebar}
                    className={`p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-colors ${!isOpen && 'mx-auto'}`}
                >
                    {isOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden whitespace-nowrap ${active
                                ? 'bg-blue-900 dark:bg-blue-800 text-white font-medium shadow-md shadow-blue-900/20'
                                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                                } ${!isOpen ? 'justify-center px-2' : ''}`}
                            title={!isOpen ? item.label : ''}
                        >
                            <Icon className={`shrink-0 ${isOpen ? 'w-5 h-5' : 'w-6 h-6'} ${active ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />

                            {isOpen && (
                                <span className="truncate">{item.label}</span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                <button
                    onClick={() => {
                        logout();
                        router.push('/admin/login');
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-red-600 dark:hover:text-red-400 transition-all group whitespace-nowrap ${!isOpen ? 'justify-center' : ''}`}
                >
                    <LogoutDoorIcon className={`shrink-0 w-6 h-6 text-slate-400 group-hover:text-red-600`} />
                    {isOpen && <span className="font-medium">Log Out</span>}
                </button>
            </div>
        </aside>
    );
};
