import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Bell, CheckCircle, AlertCircle, Info, Gift, TrendingUp, X, Check,
    Clock, DollarSign, Star, MapPin, Calendar, ChevronRight
} from 'lucide-react';
import { useRouter } from 'next/router';

interface Notification {
    id: string;
    type: 'ride' | 'payment' | 'promo' | 'system' | 'achievement';
    title: string;
    message: string;
    time: string;
    read: boolean;
    icon: any;
    color: string;
}

export default function RiderNotifications() {
    const router = useRouter();
    const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
    const [notifications, setNotifications] = useState<Notification[]>([
        {
            id: '1',
            type: 'ride',
            title: 'Ride Completed',
            message: 'Your ride to Jubilee Hills has been completed. Rate your driver!',
            time: '5 minutes ago',
            read: false,
            icon: CheckCircle,
            color: 'emerald'
        },
        {
            id: '2',
            type: 'payment',
            title: 'Payment Successful',
            message: '₹245 has been deducted from your wallet for ride #R-1234',
            time: '10 minutes ago',
            read: false,
            icon: DollarSign,
            color: 'blue'
        },
        {
            id: '3',
            type: 'promo',
            title: 'Special Offer!',
            message: 'Get 20% off on your next 3 rides. Use code: SAVE20',
            time: '1 hour ago',
            read: false,
            icon: Gift,
            color: 'purple'
        },
        {
            id: '4',
            type: 'achievement',
            title: 'Achievement Unlocked!',
            message: 'You\'ve completed 50 rides! Enjoy a special reward.',
            time: '2 hours ago',
            read: true,
            icon: Star,
            color: 'yellow'
        },
        {
            id: '5',
            type: 'system',
            title: 'App Update Available',
            message: 'Version 2.1.0 is now available with new features and improvements.',
            time: '3 hours ago',
            read: true,
            icon: Info,
            color: 'slate'
        },
        {
            id: '6',
            type: 'ride',
            title: 'Ride Reminder',
            message: 'Your scheduled ride to Airport is tomorrow at 6:00 AM',
            time: 'Yesterday',
            read: true,
            icon: Clock,
            color: 'orange'
        },
        {
            id: '7',
            type: 'payment',
            title: 'Wallet Recharged',
            message: '₹500 has been added to your wallet successfully',
            time: '2 days ago',
            read: true,
            icon: DollarSign,
            color: 'blue'
        },
        {
            id: '8',
            type: 'promo',
            title: 'Weekend Special',
            message: 'Flat ₹50 off on rides above ₹200 this weekend',
            time: '3 days ago',
            read: true,
            icon: Gift,
            color: 'purple'
        }
    ]);

    const filteredNotifications = notifications.filter(notif => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !notif.read;
        if (filter === 'read') return notif.read;
        return true;
    });

    const unreadCount = notifications.filter(n => !n.read).length;

    const getIconColor = (color: string) => {
        const colors: any = {
            emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
            blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
            purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
            yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
            orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
            slate: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
        };
        return colors[color] || colors.slate;
    };

    const handleNotificationClick = (id: string) => {
        // Mark as read when clicked
        setNotifications(notifications.map(notif =>
            notif.id === id ? { ...notif, read: true } : notif
        ));
        // Navigate to detail page
        router.push(`/rider/notifications/${id}`);
    };

    const markAsRead = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setNotifications(notifications.map(notif =>
            notif.id === id ? { ...notif, read: true } : notif
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    };

    const deleteNotification = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setNotifications(notifications.filter(notif => notif.id !== id));
    };

    const clearAll = () => {
        if (confirm('Are you sure you want to clear all notifications?')) {
            setNotifications([]);
        }
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Notifications</h1>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                            </p>
                        </div>
                        {notifications.length > 0 && (
                            <div className="flex gap-2">
                                {unreadCount > 0 && (
                                    <button
                                        onClick={markAllAsRead}
                                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white transition-colors flex items-center gap-1"
                                    >
                                        <Check size={14} />
                                        Mark All Read
                                    </button>
                                )}
                                <button
                                    onClick={clearAll}
                                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-600 hover:bg-red-700 text-white transition-colors flex items-center gap-1"
                                >
                                    <X size={14} />
                                    Clear All
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Filter Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                                <button
                                    onClick={() => setFilter('all')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filter === 'all'
                                        ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                        }`}
                                >
                                    All ({notifications.length})
                                </button>
                                <button
                                    onClick={() => setFilter('unread')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filter === 'unread'
                                        ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                        }`}
                                >
                                    Unread ({unreadCount})
                                </button>
                                <button
                                    onClick={() => setFilter('read')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${filter === 'read'
                                        ? 'bg-blue-900 dark:bg-blue-800 text-white'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                        }`}
                                >
                                    Read ({notifications.length - unreadCount})
                                </button>
                            </div>
                        </div>

                        {/* Notifications List */}
                        <div className="p-6">
                            {filteredNotifications.length === 0 ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                                        <Bell size={32} className="text-slate-400" />
                                    </div>
                                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">No notifications</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {filter === 'all' && 'You\'re all caught up!'}
                                        {filter === 'unread' && 'No unread notifications'}
                                        {filter === 'read' && 'No read notifications'}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {filteredNotifications.map((notif) => {
                                        const Icon = notif.icon;
                                        return (
                                            <div
                                                key={notif.id}
                                                onClick={() => handleNotificationClick(notif.id)}
                                                className={`p-4 rounded-lg border transition-all cursor-pointer group ${notif.read
                                                    ? 'border-slate-200 dark:border-slate-700 hover:bg-blue-50/30 dark:hover:bg-blue-900/5 hover:border-blue-200 dark:hover:border-blue-800'
                                                    : 'border-blue-200 dark:border-blue-800 bg-blue-50/30 dark:bg-blue-900/5 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 hover:border-blue-300 dark:hover:border-blue-700'
                                                    }`}
                                            >
                                                <div className="flex items-start gap-4">
                                                    {/* Icon */}
                                                    <div className={`w-10 h-10 rounded-full ${getIconColor(notif.color)} flex items-center justify-center flex-shrink-0`}>
                                                        <Icon size={18} />
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between gap-3 mb-1">
                                                            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                                                                {notif.title}
                                                            </h3>
                                                            {!notif.read && (
                                                                <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0 mt-1"></div>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 line-clamp-2">
                                                            {notif.message}
                                                        </p>
                                                        <div className="flex items-center justify-between">
                                                            <p className="text-xs text-slate-500 dark:text-slate-500">
                                                                {notif.time}
                                                            </p>
                                                            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                View Details
                                                                <ChevronRight size={14} />
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {!notif.read && (
                                                            <button
                                                                onClick={(e) => markAsRead(notif.id, e)}
                                                                className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-colors"
                                                                title="Mark as read"
                                                            >
                                                                <Check size={16} />
                                                            </button>
                                                        )}
                                                        <button
                                                            onClick={(e) => deleteNotification(notif.id, e)}
                                                            className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                                                            title="Delete"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

RiderNotifications.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
