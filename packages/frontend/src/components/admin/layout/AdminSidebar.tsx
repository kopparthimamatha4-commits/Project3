
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    Menu,
    PanelLeftClose,
    Users as IconUsers,
    BarChart3 as IconAnalytics,
    ChevronDown,
    LogOut,
    CarFront as IconCar // Better car icon for Driver
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    IconlyHome,
    IconlyWallet,
    IconlySupport,
    IconlySetting,
    IconlyLocation,
    IconlyShield
} from '@/components/common/IconlyIcons';
import { useAuth } from '@/context/AuthContext';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';

interface AdminSidebarProps {
    isOpen?: boolean;
    toggleSidebar?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen = true, toggleSidebar }) => {
    const router = useRouter();
    const { logout } = useAuth();
    const [expandedItems, setExpandedItems] = useState<string[]>([]);

    // Theme Colors
    const adminColor = '#312e81'; // Indigo
    const driverColor = '#2563eb'; // Blue
    const riderColor = '#0d9488'; // Teal

    const collapsed = !isOpen;

    const toggleExpand = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setExpandedItems(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const menuItems = [
        { icon: IconlyHome, label: 'Dashboard', href: '/admin' },
        {
            id: 'drivers',
            icon: IconCar,
            label: 'Drivers',
            href: '/admin/drivers',
            activeColor: driverColor,
            subItems: [
                { icon: IconlyShield, label: 'Verification', href: '/admin/verifications?type=driver', color: '#f97316' }, // Orange
                { icon: IconlyLocation, label: 'Trips', href: '/admin/bookings?type=driver', color: '#2563eb' }, // Blue
                { icon: IconlyWallet, label: 'Financial', href: '/admin/financials?type=driver', color: '#16a34a' }, // Green
                { icon: IconAnalytics, label: 'Analytics', href: '/admin/analytics?type=driver', color: '#9333ea' }, // Purple
            ]
        },
        {
            id: 'riders',
            icon: IconUsers,
            label: 'Riders',
            href: '/admin/users',
            activeColor: riderColor,
            subItems: [
                { icon: IconlyShield, label: 'Verification', href: '/admin/verifications?type=rider', color: '#f97316' },
                { icon: IconlyLocation, label: 'Trips', href: '/admin/bookings?type=rider', color: '#0d9488' }, // Teal
                { icon: IconlyWallet, label: 'Financial', href: '/admin/financials?type=rider', color: '#16a34a' },
                { icon: IconAnalytics, label: 'Analytics', href: '/admin/analytics?type=rider', color: '#9333ea' },
            ]
        },
        { icon: IconlySupport, label: 'Support', href: '/admin/support' },
        { icon: IconlySetting, label: 'Settings', href: '/admin/settings' },
    ];

    const handleLogout = () => {
        logout();
        router.push('/admin/login');
    };

    const renderItem = (item: any, isSubItem = false) => {
        const hasSubItems = item.subItems && item.subItems.length > 0;
        const isExpanded = expandedItems.includes(item.id);
        const isActive = router.pathname === item.href || (item.href !== '/admin' && router.pathname.startsWith(item.href));

        const currentActiveColor = item.activeColor || adminColor;

        const content = (
            <div
                style={isActive && !hasSubItems ? { backgroundColor: currentActiveColor, color: 'white' } : {}}
                className={`
                    flex items-center gap-3 px-3 py-2.5 text-sm transition-all rounded-lg border border-transparent whitespace-nowrap group
                    ${isActive && !hasSubItems
                        ? ''
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
                    ${collapsed ? 'justify-center px-0' : ''}
                    ${isSubItem ? 'ml-4 py-2' : ''}
                `}
            >
                <item.icon
                    size={isSubItem ? 18 : 20}
                    color={isActive && !hasSubItems ? '#ffffff' : (isSubItem ? item.color : 'currentColor')}
                    className={`shrink-0 ${isActive && !hasSubItems ? '' : 'text-slate-500 dark:text-slate-400 opacity-80 group-hover:opacity-100'}`}
                />
                {!collapsed && (
                    <div className="flex-1 flex items-center justify-between overflow-hidden">
                        <span className={`truncate ${isSubItem ? 'text-[13px]' : 'font-medium'}`}>{item.label}</span>
                        {hasSubItems && (
                            <div
                                onClick={(e) => toggleExpand(item.id, e)}
                                className={`p-1 rounded-md hover:bg-slate-200/50 dark:hover:bg-slate-700/50 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            >
                                <ChevronDown size={14} />
                            </div>
                        )}
                    </div>
                )}
            </div>
        );

        return (
            <div key={item.id || item.href} className="space-y-0.5">
                {hasSubItems ? (
                    <div onClick={(e) => !collapsed && toggleExpand(item.id, e)} className="cursor-pointer">
                        {content}
                    </div>
                ) : (
                    <Link href={item.href} title={collapsed ? item.label : undefined}>
                        {content}
                    </Link>
                )}

                <AnimatePresence>
                    {hasSubItems && isExpanded && !collapsed && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="overflow-hidden flex flex-col space-y-0.5 border-l border-slate-100 dark:border-slate-800 ml-5"
                        >
                            {item.subItems.map((sub: any) => renderItem(sub, true))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <div className={`h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
            {/* Sidebar Header: Logo & Toggle */}
            <div className={`flex items-center h-16 px-4 border-b border-slate-200 dark:border-slate-800 ${collapsed ? 'justify-center' : 'justify-between'}`}>
                {!collapsed ? (
                    <>
                        <div className="flex items-center gap-3.5">
                            <img src="/ddrive-logo-H.png" alt="D-Drive" className="h-11 w-auto dark:brightness-0 dark:invert transition-transform hover:scale-105" />
                            <span className="text-[9px] font-black text-white px-1.5 py-[1px] rounded-[4px] uppercase tracking-widest shadow-sm" style={{ backgroundColor: adminColor }}>Admin</span>
                        </div>
                        <button
                            onClick={toggleSidebar}
                            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Collapse Sidebar"
                        >
                            <PanelLeftClose size={20} />
                        </button>
                    </>
                ) : (
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        title="Expand Sidebar"
                    >
                        <Menu size={20} />
                    </button>
                )}
            </div>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
                <nav className="space-y-1">
                    {menuItems.map(item => renderItem(item))}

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
                    {!collapsed && <p className="text-xs text-slate-400 dark:text-slate-500">v1.2.0-Admin</p>}
                    {collapsed && <p className="text-[10px] text-slate-400">v1</p>}
                </div>
            </div>
        </div>
    );
};
