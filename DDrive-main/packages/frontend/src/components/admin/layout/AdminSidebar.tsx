
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    LayoutDashboard,
    Users,
    Car,
    Map,
    Wallet,
    Settings,
    LogOut,
    Shield,
    PanelLeftClose,
    PanelLeft,
    HelpCircle,
    Bell,
    User
} from 'lucide-react';

interface AdminSidebarProps {
    isOpen?: boolean;
    toggleSidebar?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen = true, toggleSidebar }) => {
    const router = useRouter();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
        { icon: Car, label: 'Drivers', href: '/admin/drivers' },
        { icon: Users, label: 'Riders', href: '/admin/users' },
        { icon: Map, label: 'Trips', href: '/admin/bookings' },
        { icon: Wallet, label: 'Financials', href: '/admin/financials' },
        { icon: Settings, label: 'Settings', href: '/admin/settings' },
    ];

    const isActive = (path: string) => router.pathname === path || (path !== '/admin' && router.pathname.startsWith(path));

    return (
        <aside className={`fixed left-0 top-0 h-screen bg-white transition-all duration-300 z-[60] flex flex-col border-r border-slate-200 ${isOpen ? 'w-64' : 'w-20'}`}>
            {/* Header with Toggle */}
            <div className={`h-16 flex items-center ${isOpen ? 'justify-between px-6' : 'justify-center'} border-b border-slate-100`}>
                {isOpen && (
                    <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                        <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center shrink-0">
                            <Shield className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-none">D-Drive</h1>
                        </div>
                    </div>
                )}

                <button
                    onClick={toggleSidebar}
                    className={`p-1.5 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors ${!isOpen && 'mx-auto'}`}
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
                                ? 'bg-blue-900 text-white font-medium shadow-md shadow-blue-900/20'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                } ${!isOpen ? 'justify-center px-2' : ''}`}
                            title={!isOpen ? item.label : ''}
                        >
                            <Icon className={`shrink-0 ${isOpen ? 'w-5 h-5' : 'w-6 h-6'} ${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />

                            {isOpen && (
                                <span className="truncate">{item.label}</span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout Footer */}
            <div className="p-4 border-t border-slate-100">
                <button
                    onClick={() => router.push('/login')}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-red-600 transition-all group whitespace-nowrap ${!isOpen ? 'justify-center' : ''}`}
                >
                    <LogOut className={`shrink-0 w-5 h-5 group-hover:text-red-600`} />
                    {isOpen && <span className="font-medium">Log Out</span>}
                </button>
            </div>
        </aside>
    );
};
