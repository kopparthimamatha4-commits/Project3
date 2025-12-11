import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, Clock, CreditCard, Settings, HelpCircle, LogOut, FileText, Trash2, Moon, Sun } from 'lucide-react';
import { useAuthContext } from '../../../context/AuthContext';

export const RiderSidebar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const router = useRouter();
    const { user } = useAuthContext() || {};

    const menuItems = [
        { icon: Home, label: 'Home', href: '/rider/dashboard' },
        { icon: Clock, label: 'My Bookings', href: '/rider/history' },
        { icon: FileText, label: 'Vehicle Details', href: '/rider/verify-vehicle' },
        { icon: CreditCard, label: 'Payments & Wallet', href: '/rider/wallet' },
        { icon: HelpCircle, label: 'Help & Support', href: '/rider/support' },
        { icon: Settings, label: 'Settings', href: '/rider/settings' },
    ];

    const handleLogout = () => {
        // Implement logout logic here
        router.push('/login');
    };

    const handleDeleteAccount = () => {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            // Implement delete account logic
            router.push('/');
        }
    };

    return (
        <div className="h-full w-full bg-white dark:bg-slate-900 flex flex-col border-r border-slate-100 dark:border-slate-800 transition-colors duration-300">
            {/* Header Removed to let list occupy space, relying on external toggle */}

            <div className="flex-1 overflow-y-auto pt-6 pb-4">
                <nav className="px-3 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.href || (item.href.includes('?') && router.asPath === item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`
                                        flex items-center gap-4 px-4 py-3.5 text-sm font-medium transition-all rounded-xl
                                        ${isActive
                                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                                        : 'text-slate-500 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'}
                                    `}
                            >
                                <item.icon
                                    size={20}
                                    strokeWidth={2}
                                    className={`${isActive ? 'text-[#1A3A86] dark:text-blue-400' : 'text-slate-400 dark:text-slate-300 group-hover:text-slate-600 dark:group-hover:text-white'}`}
                                />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-8 px-3">
                    <div className="h-px bg-slate-100 dark:bg-slate-800 mb-6 mx-4"></div>

                    <button
                        onClick={handleDeleteAccount}
                        className="w-full flex items-center gap-4 px-4 py-3.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors rounded-xl group"
                    >
                        <Trash2 size={20} className="opacity-80 group-hover:opacity-100" />
                        Delete Account
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-4 py-3.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200 transition-colors rounded-xl group"
                    >
                        <LogOut size={20} className="opacity-80 group-hover:opacity-100 dark:text-slate-500 dark:group-hover:text-slate-300" />
                        Logout
                    </button>
                </div>
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 text-center">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">D-Drive Rider</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">v1.0.0 (Build 240)</p>
                </div>
            </div>
        </div>
    );
};
