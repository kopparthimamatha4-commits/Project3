import React, { useState, useEffect } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Bell, Check, Trash2, X, AlertCircle, Info, TrendingUp,
    DollarSign, FileText, MapPin, Star, Filter
} from 'lucide-react';

interface Notification {
    id: string;
    type: 'info' | 'success' | 'warning' | 'earnings' | 'document' | 'trip';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
    actionUrl?: string;
}

export default function DriverNotifications() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
    const [selectedType, setSelectedType] = useState<string>('all');

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const response = await fetch('http://127.0.0.1:4000/api/driver/notifications/DRV-001');
            const data = await response.json();

            if (data.success) {
                setNotifications(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
            // Use dummy data as fallback
            setNotifications(getDummyNotifications());
        } finally {
            setLoading(false);
        }
    };

    const getDummyNotifications = (): Notification[] => [
        {
            id: '1',
            type: 'earnings',
            title: 'Payout Processed',
            message: 'Your payout of ₹5,000 has been successfully processed to your bank account.',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            read: false
        },
        {
            id: '2',
            type: 'trip',
            title: 'Trip Completed',
            message: 'You completed a trip to Jubilee Hills. Earnings: ₹285',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
            read: false
        },
        {
            id: '3',
            type: 'success',
            title: 'Rating Received',
            message: 'You received a 5-star rating from your last passenger!',
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            read: false,
            actionUrl: '/driver/profile'
        },
        {
            id: '4',
            type: 'document',
            title: 'Document Expiring Soon',
            message: 'Your driving license will expire in 30 days. Please renew it.',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            read: true,
            actionUrl: '/driver/documents'
        },
        {
            id: '5',
            type: 'info',
            title: 'New Feature Available',
            message: 'Check out our new heatmap feature to find high-demand areas!',
            timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: '6',
            type: 'warning',
            title: 'Low Acceptance Rate',
            message: 'Your acceptance rate has dropped to 85%. Maintain above 90% for better earnings.',
            timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: '7',
            type: 'earnings',
            title: 'Weekly Earnings Summary',
            message: 'You earned ₹8,500 this week! Keep up the great work.',
            timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            read: true,
            actionUrl: '/driver/earnings'
        },
        {
            id: '8',
            type: 'trip',
            title: 'Long Trip Bonus',
            message: 'You completed a long-distance trip and earned a bonus of ₹150!',
            timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: '9',
            type: 'success',
            title: 'Milestone Achieved',
            message: 'Congratulations! You have completed 100 trips. Keep driving!',
            timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: '10',
            type: 'info',
            title: 'Peak Hours Alert',
            message: 'Peak hours are from 8 AM - 10 AM and 5 PM - 8 PM. Plan your schedule accordingly.',
            timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        },
        {
            id: '11',
            type: 'warning',
            title: 'Vehicle Insurance Expiring',
            message: 'Your vehicle insurance will expire in 15 days. Please renew to continue driving.',
            timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
            read: true,
            actionUrl: '/driver/documents'
        },
        {
            id: '12',
            type: 'earnings',
            title: 'Referral Bonus Credited',
            message: 'You earned ₹500 referral bonus for inviting a new driver!',
            timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            read: true
        }
    ];

    const handleMarkAsRead = async (id: string) => {
        try {
            await fetch(`http://127.0.0.1:4000/api/driver/notifications/${id}/read`, {
                method: 'PUT'
            });

            setNotifications(notifications.map(n =>
                n.id === id ? { ...n, read: true } : n
            ));
        } catch (error) {
            console.error('Failed to mark as read:', error);
            setNotifications(notifications.map(n =>
                n.id === id ? { ...n, read: true } : n
            ));
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            await fetch('http://127.0.0.1:4000/api/driver/notifications/DRV-001/read-all', {
                method: 'PUT'
            });

            setNotifications(notifications.map(n => ({ ...n, read: true })));
        } catch (error) {
            console.error('Failed to mark all as read:', error);
            setNotifications(notifications.map(n => ({ ...n, read: true })));
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await fetch(`http://127.0.0.1:4000/api/driver/notifications/${id}`, {
                method: 'DELETE'
            });

            setNotifications(notifications.filter(n => n.id !== id));
        } catch (error) {
            console.error('Failed to delete notification:', error);
            setNotifications(notifications.filter(n => n.id !== id));
        }
    };

    const handleClearAll = async () => {
        if (!confirm('Are you sure you want to clear all notifications?')) return;

        try {
            await fetch('http://127.0.0.1:4000/api/driver/notifications/DRV-001/clear', {
                method: 'DELETE'
            });

            setNotifications([]);
        } catch (error) {
            console.error('Failed to clear notifications:', error);
            setNotifications([]);
        }
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'earnings': return DollarSign;
            case 'trip': return MapPin;
            case 'document': return FileText;
            case 'success': return Check;
            case 'warning': return AlertCircle;
            default: return Info;
        }
    };

    const getNotificationColor = (type: string) => {
        switch (type) {
            case 'earnings': return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400';
            case 'trip': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
            case 'document': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400';
            case 'success': return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
            case 'warning': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
            default: return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400';
        }
    };

    const getTimeAgo = (timestamp: string) => {
        const now = new Date();
        const time = new Date(timestamp);
        const diff = now.getTime() - time.getTime();

        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    const filteredNotifications = notifications.filter(n => {
        if (filter === 'unread' && n.read) return false;
        if (filter === 'read' && !n.read) return false;
        if (selectedType !== 'all' && n.type !== selectedType) return false;
        return true;
    });

    const unreadCount = notifications.filter(n => !n.read).length;

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-3 border-emerald-200 dark:border-emerald-700 border-t-emerald-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Loading notifications...</p>
                </div>
            </div>
        );
    }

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
                        <div className="flex gap-2">
                            {unreadCount > 0 && (
                                <button
                                    onClick={handleMarkAllAsRead}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                                >
                                    <Check size={14} />
                                    Mark All Read
                                </button>
                            )}
                            {notifications.length > 0 && (
                                <button
                                    onClick={handleClearAll}
                                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium flex items-center gap-1 transition-colors"
                                >
                                    <Trash2 size={14} />
                                    Clear All
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto p-5">
                    {/* Filters */}
                    <div className="mb-5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4">
                        <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center gap-2">
                                <Filter size={16} className="text-slate-500 dark:text-slate-400" />
                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Filter:</span>
                            </div>

                            {/* Read/Unread Filter */}
                            <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                {['all', 'unread', 'read'].map((f) => (
                                    <button
                                        key={f}
                                        onClick={() => setFilter(f as any)}
                                        className={`px-3 py-1 rounded text-xs font-medium transition-colors ${filter === f
                                            ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        {f.charAt(0).toUpperCase() + f.slice(1)}
                                    </button>
                                ))}
                            </div>

                            {/* Type Filter */}
                            <select
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700"
                            >
                                <option value="all">All Types</option>
                                <option value="earnings">Earnings</option>
                                <option value="trip">Trips</option>
                                <option value="document">Documents</option>
                                <option value="success">Success</option>
                                <option value="warning">Warnings</option>
                                <option value="info">Info</option>
                            </select>
                        </div>
                    </div>

                    {/* Notifications List */}
                    {filteredNotifications.length === 0 ? (
                        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-12 text-center">
                            <Bell size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No notifications</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {filter !== 'all' || selectedType !== 'all'
                                    ? 'No notifications match your filters'
                                    : "You're all caught up!"}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredNotifications.map((notification) => (
                                <NotificationCard
                                    key={notification.id}
                                    notification={notification}
                                    onMarkAsRead={handleMarkAsRead}
                                    onDelete={handleDelete}
                                    getIcon={getNotificationIcon}
                                    getColor={getNotificationColor}
                                    getTimeAgo={getTimeAgo}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

// Notification Card Component
const NotificationCard: React.FC<{
    notification: Notification;
    onMarkAsRead: (id: string) => void;
    onDelete: (id: string) => void;
    getIcon: (type: string) => any;
    getColor: (type: string) => string;
    getTimeAgo: (timestamp: string) => string;
}> = ({ notification, onMarkAsRead, onDelete, getIcon, getColor, getTimeAgo }) => {
    const Icon = getIcon(notification.type);

    const handleCardClick = () => {
        window.location.href = `/driver/notifications/${notification.id}`;
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDelete(notification.id);
    };

    return (
        <div
            onClick={handleCardClick}
            className={`bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-4 transition-all hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 hover:border-emerald-200 dark:hover:border-emerald-800 hover:shadow-sm cursor-pointer ${!notification.read ? 'border-l-4 border-l-emerald-700' : ''
                }`}
        >
            <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg ${getColor(notification.type)} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                            {notification.title}
                            {!notification.read && (
                                <span className="ml-2 inline-block w-2 h-2 bg-emerald-700 rounded-full"></span>
                            )}
                        </h3>
                        <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            {getTimeAgo(notification.timestamp)}
                        </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 line-clamp-2">
                        {notification.message}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                            Click to view full message
                        </span>
                        <button
                            onClick={handleDelete}
                            className="ml-auto text-xs text-red-600 dark:text-red-400 hover:underline font-medium"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

DriverNotifications.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
