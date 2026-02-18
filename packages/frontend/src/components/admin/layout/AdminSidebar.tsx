
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    LayoutDashboard,
    Users,
    CarFront,
    Map,
    Wallet,
    Settings,
    PanelLeftClose,
    PanelLeft,
    ChevronDown,
    CheckCircle,
    BarChart3,
    Headphones,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';
import { useAuth } from '@/context/AuthContext';

interface SidebarItem {
    icon: any;
    label: string;
    href: string;
}

interface SidebarGroup {
    icon: any;
    label: string;
    id: string;
    items: SidebarItem[];
}

interface AdminSidebarProps {
    isOpen?: boolean;
    toggleSidebar?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen = true, toggleSidebar }) => {
    const router = useRouter();
    const { logout } = useAuth();
    const [expandedGroups, setExpandedGroups] = useState<string[]>(['drivers', 'riders']);

    const toggleGroup = (groupId: string) => {
        setExpandedGroups(prev =>
            prev.includes(groupId)
                ? prev.filter(id => id !== groupId)
                : [...prev, groupId]
        );
    };

    const isActive = (path: string) => {
        if (path === '/admin') return router.pathname === '/admin';
        // Exact match or sub-path with query param check if needed
        const currentPath = router.asPath;
        return currentPath.startsWith(path);
    };

    const driverGroup: SidebarGroup = {
        icon: CarFront,
        label: 'Drivers',
        id: 'drivers',
        items: [
            { icon: Users, label: 'All Drivers', href: '/admin/drivers' },
            { icon: CheckCircle, label: 'Verification', href: '/admin/verifications?type=driver' },
            { icon: Map, label: 'Trips', href: '/admin/bookings?type=driver' },
            { icon: Wallet, label: 'Financials', href: '/admin/financials?type=driver' },
            { icon: BarChart3, label: 'Analytics', href: '/admin/analytics?type=driver' },
        ]
    };

    const riderGroup: SidebarGroup = {
        icon: Users,
        label: 'Riders',
        id: 'riders',
        items: [
            { icon: Users, label: 'All Riders', href: '/admin/users' },
            { icon: CheckCircle, label: 'Verification', href: '/admin/verifications?type=rider' },
            { icon: Map, label: 'Trips', href: '/admin/bookings?type=rider' },
            { icon: Wallet, label: 'Financials', href: '/admin/financials?type=rider' },
            { icon: BarChart3, label: 'Analytics', href: '/admin/analytics?type=rider' },
        ]
    };

    const navItem = (item: SidebarItem, isSubItem = false) => {
        const Icon = item.icon;
        const active = isActive(item.href);

        return (
            <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl transition-all duration-200 group relative overflow-hidden whitespace-nowrap ${active
                    ? 'bg-blue-900 dark:bg-blue-800 text-white font-medium shadow-md shadow-blue-900/20'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    } ${!isOpen ? 'justify-center px-2 py-3' : isSubItem ? 'pl-11 pr-4 py-2.5 text-sm' : 'px-4 py-3'}`}
                title={!isOpen ? item.label : ''}
            >
                <Icon className={`shrink-0 ${isOpen ? (isSubItem ? 'w-4 h-4' : 'w-5 h-5') : 'w-6 h-6'} ${active ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`} />
                {isOpen && <span className="truncate">{item.label}</span>}
            </Link>
        );
    };

    const renderGroup = (group: SidebarGroup) => {
        const isExpanded = expandedGroups.includes(group.id);
        const Icon = group.icon;
        const isAnyItemActive = group.items.some(item => isActive(item.href));

        return (
            <div key={group.id} className="space-y-1">
                <button
                    onClick={() => isOpen && toggleGroup(group.id)}
                    className={`w-full flex items-center justify-between rounded-xl transition-all duration-200 group ${!isOpen ? 'justify-center px-2 py-3' : 'px-4 py-3'} 
                        ${isAnyItemActive && (!isExpanded || !isOpen) ? 'bg-blue-50 dark:bg-blue-900/10 text-blue-900 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                    <div className="flex items-center gap-3 overflow-hidden">
                        <Icon className={`shrink-0 ${isOpen ? 'w-5 h-5' : 'w-6 h-6'} ${isAnyItemActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                        {isOpen && <span className="font-semibold text-sm uppercase tracking-wider">{group.label}</span>}
                    </div>
                    {isOpen && (
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                    )}
                </button>

                <AnimatePresence initial={false}>
                    {isOpen && isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="overflow-hidden flex flex-col gap-1 ml-4 border-l border-slate-100 dark:border-slate-800"
                        >
                            {group.items.map(item => navItem(item, true))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <aside className={`fixed left-0 top-0 h-screen bg-white dark:bg-slate-900 transition-all duration-300 z-[60] flex flex-col border-r border-slate-200 dark:border-slate-800 ${isOpen ? 'w-64' : 'w-20'}`}>
            {/* Header with Toggle */}
            <div className={`h-16 flex items-center ${isOpen ? 'justify-between px-6' : 'justify-center'} border-b border-slate-200 dark:border-slate-800`}>
                {isOpen && (
                    <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
                        <img src="/logo.png" alt="D-Drive" className="h-8 w-auto object-contain dark:brightness-0 dark:invert" />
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
            <div className="flex-1 overflow-y-auto py-6 px-3 custom-scrollbar">
                <div className="space-y-6">
                    <div className="space-y-1">
                        {navItem({ icon: LayoutDashboard, label: 'Dashboard', href: '/admin' })}
                    </div>

                    <div className="space-y-2">
                        {renderGroup(driverGroup)}
                    </div>

                    <div className="space-y-2">
                        {renderGroup(riderGroup)}
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-1">
                        {navItem({ icon: Headphones, label: 'Support', href: '/admin/support' })}
                        {navItem({ icon: Settings, label: 'Settings', href: '/admin/settings' })}
                    </div>
                </div>
            </div>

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
