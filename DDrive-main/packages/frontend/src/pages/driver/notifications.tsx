import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Bell, Check, Trash2, X, IndianRupee, AlertCircle, Info,
    TrendingUp, MapPin, ChevronRight, Star, Clock, ShieldAlert,
    ExternalLink
} from 'lucide-react';

interface Notification {
    id: string;
    type: 'ride' | 'earnings' | 'system' | 'alert' | 'safety' | 'milestone';
    title: string;
    message: string;
    time: string;
    date: 'today' | 'yesterday' | 'older';
    read: boolean;
    actionLabel?: string;
    actionRoute?: string;
    priority?: 'high' | 'normal';
}

const DUMMY_NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'ride',
        title: 'New Ride Request',
        message: 'You have a new ride request from Hitech City to Jubilee Hills. Distance: 5.2 km.',
        time: '2 mins ago',
        date: 'today',
        read: false,
        actionLabel: 'View on Map',
        actionRoute: '/driver/trip',
        priority: 'high'
    },
    {
        id: '2',
        type: 'earnings',
        title: 'Daily Earnings Update',
        message: 'Congratulations! You earned ₹1,250 today from 8 completed trips.',
        time: '1 hour ago',
        date: 'today',
        read: false,
        actionLabel: 'View Revenue',
        actionRoute: '/driver/earnings',
    },
    {
        id: '5',
        type: 'safety',
        title: 'Safety Alert: Road Closure',
        message: 'Major road closure on Jubilee Hills Road No. 36 due to construction. Expect delays.',
        time: '3 hours ago',
        date: 'today',
        read: false,
        actionLabel: 'Check Route',
        actionRoute: '/driver/trip',
        priority: 'high'
    },
    {
        id: '6',
        type: 'milestone',
        title: 'New Rank Unlock: Silver Partner',
        message: 'You reached Silver Partner status! Enjoy 10% lower platform fees for the next 7 days.',
        time: '23 hours ago',
        date: 'yesterday',
        read: true,
        actionLabel: 'View Benefits',
        actionRoute: '/driver/earnings',
    },
    {
        id: '3',
        type: 'system',
        title: 'App Update Available',
        message: 'Version 2.2.0 is now available. Optimized GPS tracking and new dark mode improvements.',
        time: '1 day ago',
        date: 'older',
        read: true,
        actionLabel: 'Update Now',
    },
    {
        id: '4',
        type: 'alert',
        title: 'High Demand Area',
        message: 'Gachibowli area has high demand right now. Head there for 1.5x surge pricing!',
        time: '2 days ago',
        date: 'older',
        read: true,
        actionLabel: 'Navigate There',
    }
];

export default function DriverNotifications() {
    const router = useRouter();
    const [notifications, setNotifications] = useState<Notification[]>(DUMMY_NOTIFICATIONS);
    const [filter, setFilter] = useState<'all' | 'unread'>('all');

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAsRead = (id: string) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const handleDelete = (id: string) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const handleMarkAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const handleClearAll = () => {
        setNotifications([]);
    };

    const filteredNotifications = filter === 'unread'
        ? notifications.filter(n => !n.read)
        : notifications;

    const getThemedStyle = (type: string, priority?: string) => {
        const baseStyle = {
            bg: 'bg-white dark:bg-slate-900',
            border: 'border-slate-100 dark:border-slate-800',
        };

        switch (type) {
            case 'earnings':
                return {
                    ...baseStyle,
                    iconBg: 'bg-emerald-50 dark:bg-emerald-900/20',
                    iconColor: 'text-emerald-600 dark:text-emerald-400'
                };
            case 'milestone':
                return {
                    ...baseStyle,
                    iconBg: 'bg-emerald-50 dark:bg-emerald-900/20',
                    iconColor: 'text-emerald-600 dark:text-emerald-400'
                };
            case 'safety':
            case 'alert':
                return {
                    ...baseStyle,
                    iconBg: 'bg-red-50 dark:bg-red-900/20',
                    iconColor: 'text-red-600 dark:text-red-400'
                };
            default:
                return {
                    ...baseStyle,
                    iconBg: 'bg-slate-50 dark:bg-slate-800',
                    iconColor: 'text-slate-600 dark:text-slate-400'
                };
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'ride': return <MapPin size={20} className="stroke-[1.5]" />;
            case 'earnings': return <IndianRupee size={20} className="stroke-[1.5]" />;
            case 'system': return <Info size={20} className="stroke-[1.5]" />;
            case 'alert': return <TrendingUp size={20} className="stroke-[1.5]" />;
            case 'safety': return <ShieldAlert size={20} className="stroke-[1.5]" />;
            case 'milestone': return <Star size={20} className="stroke-[1.5]" />;
            default: return <Bell size={20} className="stroke-[1.5]" />;
        }
    };

    const groupNotifications = (list: Notification[]) => {
        return {
            today: list.filter(n => n.date === 'today'),
            yesterday: list.filter(n => n.date === 'yesterday'),
            older: list.filter(n => n.date === 'older'),
        };
    };

    const grouped = groupNotifications(filteredNotifications);

    const NotificationCard = ({ notification }: { notification: Notification }) => {
        const theme = getThemedStyle(notification.type, notification.priority);
        const isUnread = !notification.read;

        return (
            <div
                className={`group relative p-6 rounded-3xl border transition-all duration-500 
                ${isUnread
                        ? 'bg-white dark:bg-slate-900 shadow-xl shadow-emerald-900/5 border-emerald-100/50 dark:border-emerald-500/20'
                        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-black/20'
                    }`}
            >
                {/* Unread Indicator Dot */}
                {isUnread && (
                    <div className="absolute top-6 right-6 flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                    </div>
                )}

                <div className="flex items-start gap-5">
                    {/* Icon Container */}
                    <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center shrink-0 transition-colors duration-300 ${theme.iconBg} ${theme.iconColor}`}>
                        {getIcon(notification.type)}
                    </div>

                    <div className="flex-1 min-w-0 pt-1">
                        {/* Header Area */}
                        <div className="flex flex-col gap-1 mb-3">
                            <h3 className={`text-base font-bold dark:text-white pr-8 
                                ${isUnread ? 'text-slate-900' : 'text-slate-700'}`}>
                                {notification.title}
                            </h3>
                            <div className="flex items-center gap-2">
                                <span className={`text-[11px] font-bold uppercase tracking-wider 
                                    ${isUnread ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                                    {notification.time}
                                </span>
                                {notification.priority === 'high' && (
                                    <>
                                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-500">High Priority</span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Message */}
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl font-medium mb-5">
                            {notification.message}
                        </p>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3">
                            {notification.actionLabel && (
                                <button
                                    onClick={() => notification.actionRoute && router.push(notification.actionRoute)}
                                    className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:translate-y-[-1px] hover:shadow-lg hover:shadow-emerald-900/20 active:translate-y-[1px] transition-all"
                                >
                                    {notification.actionLabel}
                                    <ChevronRight size={14} className="opacity-70" />
                                </button>
                            )}

                            <div className="flex items-center gap-1 ml-auto transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                                {!notification.read && (
                                    <button
                                        onClick={() => handleMarkAsRead(notification.id)}
                                        className="p-2.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-xl transition-all hover:scale-105 active:scale-95"
                                        title="Mark as read"
                                    >
                                        <Check size={18} strokeWidth={2.5} />
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(notification.id)}
                                    className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all hover:scale-105 active:scale-95"
                                    title="Delete notification"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <DriverLayout>
            <div className="min-h-screen bg-slate-50/50 dark:bg-black">
                {/* Header Section */}
                <div className="bg-white dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80">
                    <div className="max-w-4xl mx-auto px-6 py-8">
                        <div className="flex items-end justify-between gap-6 mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Inbox</h1>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">
                                    You have <span className="text-emerald-600 dark:text-emerald-400 font-bold">{unreadCount} new</span> notifications
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleMarkAllRead}
                                    className="h-11 px-4 flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-emerald-500 hover:text-emerald-600 transition-all active:scale-95 shadow-sm"
                                    title="Mark all read"
                                >
                                    <Check size={16} /> <span className="hidden sm:inline">Mark All Read</span>
                                </button>
                                <button
                                    onClick={handleClearAll}
                                    className="h-11 w-11 flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 hover:text-red-500 hover:border-red-500 transition-all active:scale-95 shadow-sm"
                                    title="Clear all"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Navigation Tabs */}
                        <div className="flex gap-6 border-b border-slate-100 dark:border-slate-800">
                            <button
                                onClick={() => setFilter('all')}
                                className={`pb-4 text-xs font-bold uppercase tracking-widest transition-all relative ${filter === 'all'
                                    ? 'text-slate-900 dark:text-white'
                                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                                    }`}
                            >
                                All Notifications
                                {filter === 'all' && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-900 dark:bg-white rounded-t-full" />
                                )}
                            </button>
                            <button
                                onClick={() => setFilter('unread')}
                                className={`pb-4 text-xs font-bold uppercase tracking-widest transition-all relative ${filter === 'unread'
                                    ? 'text-emerald-600 dark:text-white'
                                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                                    }`}
                            >
                                Unread
                                {unreadCount > 0 && (
                                    <span className="ml-2 px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-md text-[9px]">
                                        {unreadCount}
                                    </span>
                                )}
                                {filter === 'unread' && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-emerald-600 dark:bg-white rounded-t-full" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Notifications List */}
                <div className="max-w-4xl mx-auto px-6 py-10">
                    {filteredNotifications.length === 0 ? (
                        <div className="text-center py-32 flex flex-col items-center animate-in fade-in zoom-in duration-500">
                            <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100 dark:border-slate-700">
                                <Bell size={32} className="text-slate-300 dark:text-slate-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No notifications</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                                {filter === 'unread'
                                    ? "You've read all your important messages."
                                    : "We'll notify you when something important arrives."}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            {/* Today Section */}
                            {grouped.today.length > 0 && (
                                <section className="animate-in slide-in-from-bottom-4 duration-500 delay-100">
                                    <div className="flex items-center gap-4 mb-6">
                                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Today</h2>
                                        <div className="h-px flex-1 bg-slate-200/50 dark:bg-slate-800"></div>
                                    </div>
                                    <div className="grid gap-4">
                                        {grouped.today.map(n => <NotificationCard key={n.id} notification={n} />)}
                                    </div>
                                </section>
                            )}

                            {/* Yesterday Section */}
                            {grouped.yesterday.length > 0 && (
                                <section className="animate-in slide-in-from-bottom-4 duration-500 delay-200">
                                    <div className="flex items-center gap-4 mb-6">
                                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Yesterday</h2>
                                        <div className="h-px flex-1 bg-slate-200/50 dark:bg-slate-800"></div>
                                    </div>
                                    <div className="grid gap-4">
                                        {grouped.yesterday.map(n => <NotificationCard key={n.id} notification={n} />)}
                                    </div>
                                </section>
                            )}

                            {/* Older Section */}
                            {grouped.older.length > 0 && (
                                <section className="animate-in slide-in-from-bottom-4 duration-500 delay-300">
                                    <div className="flex items-center gap-4 mb-6">
                                        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Earlier</h2>
                                        <div className="h-px flex-1 bg-slate-200/50 dark:bg-slate-800"></div>
                                    </div>
                                    <div className="grid gap-4">
                                        {grouped.older.map(n => <NotificationCard key={n.id} notification={n} />)}
                                    </div>
                                </section>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </DriverLayout>
    );
}
