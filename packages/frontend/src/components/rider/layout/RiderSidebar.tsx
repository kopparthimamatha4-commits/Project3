import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, PanelLeftClose, User } from 'lucide-react';
import { IconlyHome, IconlyActivity, IconlyWallet, IconlySupport, IconlySetting, IconlyLogout, IconlyDocument } from '@/components/common/IconlyIcons';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';
import { useAuth } from '@/context/AuthContext';

interface RiderSidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
    collapsed?: boolean;
}

export const RiderSidebar: React.FC<RiderSidebarProps> = ({ onClose, collapsed = false }) => {
    const router = useRouter();
    const { logout } = useAuth();

    // Rider Theme Blue: #1e3a8a (blue-900)
    const activeColor = '#1e3a8a';

    const menuItems = [
        { icon: IconlyHome, label: 'Home', href: '/rider/dashboard' },
        { icon: IconlyActivity, label: 'Activity', href: '/rider/activity' },
        { icon: IconlyActivity, label: 'My Rides', href: '/rider/rides' },
        { icon: IconlyWallet, label: 'Wallet', href: '/rider/wallet' },
        { icon: IconlyDocument, label: 'Documents', href: '/rider/documents' },
        { icon: IconlySupport, label: 'Help & Support', href: '/rider/support' },
        { icon: IconlySetting, label: 'Settings', href: '/rider/settings' },
        { icon: User, label: 'Profile', href: '/rider/profile' },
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
                        <div className="flex items-center gap-3.5">
                            <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-11 w-auto dark:brightness-0 dark:invert transition-transform hover:scale-105" />
                            {/* Compact Badge with reduced breadth */}
                            <span className="text-[9px] font-black text-white px-1.5 py-[1px] rounded-[4px] uppercase tracking-widest shadow-sm" style={{ backgroundColor: activeColor }}>Rider</span>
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
                                style={isActive ? { backgroundColor: activeColor, color: 'white' } : {}}
                                className={`
                                    flex items-center gap-3 px-3 py-2.5 text-sm transition-all rounded-lg border border-transparent whitespace-nowrap
                                    ${isActive
                                        ? '' // Inline style handles background
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
                                    ${collapsed ? 'justify-center px-0' : ''}
                                `}
                            >
                                <item.icon
                                    size={20}
                                    color={isActive ? '#ffffff' : 'currentColor'}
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
                            w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 dark:text-slate-400 
                            hover:bg-red-50 dark:hover:bg-red-900/10 
                            hover:text-red-600 dark:hover:text-red-400 transition-all rounded-lg border border-transparent mt-4 group
                            ${collapsed ? 'justify-center px-0' : ''}
                        `}
                    >
                        <LogoutDoorIcon className="text-slate-500 group-hover:text-red-600" />
                        {!collapsed && <span>Log Out</span>}
                    </button>
                </nav>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center">
                    {!collapsed && <p className="text-xs text-slate-400 dark:text-slate-500">v1.2.0</p>}
                    {collapsed && <p className="text-[10px] text-slate-400">v1</p>}
                </div>
            </div>
        </div>
    );
};
