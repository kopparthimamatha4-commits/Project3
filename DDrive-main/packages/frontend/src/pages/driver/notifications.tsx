import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Bell, Check, Trash2, X, DollarSign, AlertCircle, Info, TrendingUp } from 'lucide-react';

interface Notification {
    id: string;
    type: 'ride' | 'earnings' | 'system' | 'alert';
    title: string;
    message: string;
    time: string;
    read: boolean;
}

const DUMMY_NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'ride',
        title: 'New Ride Request',
        message: 'You have a new ride request from Hitech City to Jubilee Hills',
        time: '2 mins ago',
        read: false
    },
    {
        id: '2',
        type: 'earnings',
        title: 'Daily Earnings Update',
        message: 'You earned ₹1,250 today from 8 completed trips',
        time: '1 hour ago',
        read: false
    },
    {
        id: '3',
        type: 'system',
        title: 'App Update Available',
        message: 'Version 2.1.0 is now available with new features',
        time: '3 hours ago',
        read: true
    },
    {
        id: '4',
        type: 'alert',
        title: 'High Demand Area',
        message: 'Gachibowli area has high demand right now. Head there for more rides!',
        time: '5 hours ago',
        read: true
    }
];

export default function DriverNotifications() {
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

    const getIcon = (type: string) => {
        switch (type) {
            case 'ride': return <Bell size={20} className="text-blue-500" />;
            case 'earnings': return <DollarSign size={20} className="text-green-500" />;
            case 'system': return <Info size={20} className="text-slate-500" />;
            case 'alert': return <TrendingUp size={20} className="text-orange-500" />;
            default: return <Bell size={20} />;
        }
    };

    return (
        <DriverLayout>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
                    <div className="max-w-4xl mx-auto px-4 py-4">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h1 className="text-2xl font-black text-slate-900 dark:text-white">Notifications</h1>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                    {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleMarkAllRead}
                                    className="px-3 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                >
                                    Mark All Read
                                </button>
                                <button
                                    onClick={handleClearAll}
                                    className="px-3 py-1.5 text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                    Clear All
                                </button>
                            </div>
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => setFilter('all')}
                                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${filter === 'all'
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                            >
                                All ({notifications.length})
                            </button>
                            <button
                                onClick={() => setFilter('unread')}
                                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${filter === 'unread'
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                            >
                                Unread ({unreadCount})
                            </button>
                        </div>
                    </div>
                </div>

                {/* Notifications List */}
                <div className="max-w-4xl mx-auto px-4 py-6">
                    {filteredNotifications.length === 0 ? (
                        <div className="text-center py-16">
                            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Bell size={32} className="text-slate-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No notifications</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {filter === 'unread' ? 'All caught up!' : 'You have no notifications yet'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredNotifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`bg-white dark:bg-slate-900 rounded-2xl p-4 border-2 transition-all ${notification.read
                                            ? 'border-slate-100 dark:border-slate-800'
                                            : 'border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-900/10'
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                                            {getIcon(notification.type)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2 mb-1">
                                                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                                                    {notification.title}
                                                </h3>
                                                <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                                                    {notification.time}
                                                </span>
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                                {notification.message}
                                            </p>
                                            <div className="flex gap-2">
                                                {!notification.read && (
                                                    <button
                                                        onClick={() => handleMarkAsRead(notification.id)}
                                                        className="flex items-center gap-1 px-3 py-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                    >
                                                        <Check size={14} />
                                                        Mark as read
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(notification.id)}
                                                    className="flex items-center gap-1 px-3 py-1 text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={14} />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </DriverLayout>
    );
}
