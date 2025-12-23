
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
    Shield
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
    const router = useRouter();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
        { icon: Car, label: 'Drivers', href: '/admin/drivers' },
        { icon: Users, label: 'Riders', href: '/admin/users' }, // Changed from /users to /admin/users based on typical admin routes
        { icon: Map, label: 'Trips', href: '/admin/bookings' },
        { icon: Wallet, label: 'Financials', href: '/admin/financials' },
        { icon: Settings, label: 'Settings', href: '/admin/settings' },
    ];

    const isActive = (path: string) => router.pathname === path;

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col z-50 transition-all duration-300 shadow-xl">
            {/* Logo Area */}
            <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/50">
                    <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h1 className="text-xl font-bold tracking-tight">D-Drive</h1>
                    <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">Admin Portal</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${active
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 font-medium'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400 group-hover:text-white transition-colors'}`} />
                            <span>{item.label}</span>

                            {active && (
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white/20 rounded-l-full"></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile / Logout */}
            <div className="p-4 border-t border-slate-800">
                <div className="bg-slate-800/50 rounded-xl p-3 flex items-center gap-3 mb-3 border border-slate-700/50">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold border border-slate-600">
                        A
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-bold text-white truncate">Administrator</p>
                        <p className="text-xs text-slate-400 truncate">admin@ddrive.com</p>
                    </div>
                </div>

                <button
                    onClick={() => router.push('/login')}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-all text-sm font-medium"
                >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};
