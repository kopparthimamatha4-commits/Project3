import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { LayoutDashboard, Wallet, User, Car, FileText, Settings, HelpCircle, LogOut, Gift, BarChart2, BookOpen, Clock } from 'lucide-react';
import { useAuthContext } from '@/context/AuthContext';

interface DriverSidebarProps {
    onClose?: () => void;
}

export const DriverSidebar: React.FC<DriverSidebarProps> = ({ onClose }) => {
    const router = useRouter();
    const { logout } = useAuthContext();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Home', href: '/driver/dashboard' },
        { icon: FileText, label: 'Documents', href: '/driver/documents' },
        { icon: Wallet, label: 'Earnings', href: '/driver/earnings' },
        { icon: HelpCircle, label: 'Help & Support', href: '/driver/help' },
        { icon: Settings, label: 'Settings', href: '/driver/settings' },
    ];

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors duration-300">
            {/* Header / Logo Area */}
            <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                    <div>
                        <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tighter">DRIVER APP</h2>
                    </div>
                </div>
            </div>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto pt-6 pb-4">
                <nav className="px-3 space-y-2">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onClose}
                                className={`
                                    flex items-center gap-4 px-4 py-3.5 text-sm font-bold transition-all rounded-xl group
                                    ${isActive
                                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/20'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
                                `}
                            >
                                <item.icon
                                    size={20}
                                    strokeWidth={2}
                                    className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300'}
                                />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-4 px-4 py-3.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-500 dark:hover:text-red-400 transition-colors rounded-xl group"
                >
                    <LogOut size={20} className="group-hover:text-red-500 dark:group-hover:text-red-400 opacity-80 group-hover:opacity-100" />
                    Log Out
                </button>
                <div className="mt-4 text-center">
                    <p className="text-[10px] text-slate-400 dark:text-slate-600 font-medium">v1.0.0 (Phase 1)</p>
                </div>
            </div>
        </div>
    );
};
