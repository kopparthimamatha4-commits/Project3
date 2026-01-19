import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { LayoutDashboard, Wallet, User, Car, FileText, Settings, HelpCircle, LogOut, Bell, Clock, Menu, PanelLeftClose } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface DriverSidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
    collapsed?: boolean;
}

export const DriverSidebar: React.FC<DriverSidebarProps> = ({ onClose, collapsed = false }) => {
    const router = useRouter();
    const { logout } = useAuth();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Home', href: '/driver/dashboard' },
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
            {/* Sidebar Header: Logo & Toggle */}
            <div className={`flex items-center h-16 px-4 border-b border-slate-200 dark:border-slate-800 ${collapsed ? 'justify-center' : 'justify-between'}`}>
                {!collapsed ? (
                    <>
                        <div className="flex items-center gap-2">
                            <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-8 w-auto dark:brightness-0 dark:invert" />
                            <span className="text-xs font-black bg-slate-900 text-white px-1.5 py-0.5 rounded uppercase tracking-wider dark:bg-white dark:text-slate-900">Driver</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Collapse Sidebar"
                        >
                            <PanelLeftClose size={20} />
                        </button>
                    </>
                ) : (
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Expand Sidebar"
                    >
                        <Menu size={20} />
                    </button>
                )}
            </div>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                <nav className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onClose}
                                title={collapsed ? item.label : undefined}
                                className={`
                                    flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all rounded-lg border border-transparent
                                    ${isActive
                                        ? 'bg-emerald-800 dark:bg-emerald-700 text-white'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 hover:text-slate-900 dark:hover:text-white'}
                                    ${collapsed ? 'justify-center px-0' : ''}
                                `}
                            >
                                <item.icon
                                    size={20}
                                    strokeWidth={2}
                                    className={`shrink-0 ${isActive ? '' : 'text-slate-500 dark:text-slate-400'}`}
                                />
                                {!collapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        title={collapsed ? "Log Out" : undefined}
                        className={`
                            w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 
                            hover:bg-red-50/50 dark:hover:bg-red-900/10 hover:border-red-200 dark:hover:border-red-800 
                            hover:text-red-600 dark:hover:text-red-400 transition-all rounded-lg border border-transparent mt-4
                            ${collapsed ? 'justify-center px-0' : ''}
                        `}
                    >
                        <LogOut size={20} strokeWidth={2} />
                        {!collapsed && <span>Log Out</span>}
                    </button>
                </nav>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center">
                    {!collapsed && <p className="text-xs text-slate-400 dark:text-slate-500">v1.0.0</p>}
                    {collapsed && <p className="text-[10px] text-slate-400">v1</p>}
                </div>
            </div>
        </div>
    );
};
