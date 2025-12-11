import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Bell, Gift, AlertCircle, Check, Trash2, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Notification {
    id: string;
    type: 'promo' | 'trip' | 'system' | 'reward';
    title: string;
    message: string;
    time: string;
    read: boolean;
}

export default function RiderNotifications() {
    const [notifications, setNotifications] = useState<Notification[]>([
        {
            id: '1',
            type: 'trip',
            title: 'Trip Completed',
            message: 'Your trip to Jubilee Hills has been completed. Fare: ₹250',
            time: '2 hours ago',
            read: false
        },
        {
            id: '2',
            type: 'promo',
            title: 'New Promo Code!',
            message: 'Use code WEEKEND30 and get 30% off on your next ride',
            time: '5 hours ago',
            read: false
        },
        {
            id: '3',
            type: 'reward',
            title: 'Referral Bonus Credited',
            message: '₹100 has been added to your wallet for successful referral',
            time: '1 day ago',
            read: true
        },
        {
            id: '4',
            type: 'system',
            title: 'App Update Available',
            message: 'New version 2.5.0 is available with exciting features',
            time: '2 days ago',
            read: true
        },
        {
            id: '5',
            type: 'trip',
            title: 'Driver Assigned',
            message: 'Rajesh Kumar is on the way to pick you up. ETA: 5 mins',
            time: '3 days ago',
            read: true
        }
    ]);

    const [filter, setFilter] = useState<'all' | 'unread'>('all');

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAsRead = (id: string) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const handleDelete = (id: string) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const handleClearAll = () => {
        setNotifications([]);
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'promo':
                return { icon: Gift, color: 'text-purple-600 bg-purple-100' };
            case 'trip':
                return { icon: Bell, color: 'text-blue-600 bg-blue-100' };
            case 'reward':
                return { icon: Gift, color: 'text-green-600 bg-green-100' };
            case 'system':
                return { icon: AlertCircle, color: 'text-orange-600 bg-orange-100' };
            default:
                return { icon: Bell, color: 'text-slate-600 bg-slate-100' };
        }
    };

    const filteredNotifications = filter === 'unread'
        ? notifications.filter(n => !n.read)
        : notifications;

    return (
        <RiderLayout>
            <div className="min-h-full p-6 lg:p-10 lg:pt-12 bg-slate-50">
                <div className="max-w-4xl mx-auto space-y-6">

                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 shrink-0 invisible"></div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
                                <p className="text-slate-500">
                                    {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                                </p>
                            </div>
                        </div>
                        {notifications.length > 0 && (
                            <div className="flex gap-2">
                                {unreadCount > 0 && (
                                    <Button
                                        variant="outline"
                                        onClick={handleMarkAllAsRead}
                                        className="text-[#1A3A86]"
                                    >
                                        <CheckCheck size={18} className="mr-2" /> Mark all read
                                    </Button>
                                )}
                                <Button
                                    variant="outline"
                                    onClick={handleClearAll}
                                    className="text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 size={18} className="mr-2" /> Clear all
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex gap-2 bg-white rounded-lg p-1 border border-slate-200 w-fit">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-md font-medium text-sm transition-colors ${filter === 'all'
                                ? 'bg-[#1A3A86] text-white'
                                : 'text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            All ({notifications.length})
                        </button>
                        <button
                            onClick={() => setFilter('unread')}
                            className={`px-4 py-2 rounded-md font-medium text-sm transition-colors ${filter === 'unread'
                                ? 'bg-[#1A3A86] text-white'
                                : 'text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            Unread ({unreadCount})
                        </button>
                    </div>

                    {/* Notifications List */}
                    {filteredNotifications.length > 0 ? (
                        <div className="space-y-3">
                            {filteredNotifications.map((notification) => {
                                const { icon: Icon, color } = getIcon(notification.type);
                                return (
                                    <div
                                        key={notification.id}
                                        className={`bg-white rounded-xl border transition-all group hover:shadow-md ${notification.read
                                            ? 'border-slate-200'
                                            : 'border-blue-200 bg-blue-50/30'
                                            }`}
                                    >
                                        <div className="p-4 flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${color}`}>
                                                <Icon size={24} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-4 mb-1">
                                                    <h3 className="font-bold text-slate-900">{notification.title}</h3>
                                                    {!notification.read && (
                                                        <div className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-2"></div>
                                                    )}
                                                </div>
                                                <p className="text-sm text-slate-600 mb-2">{notification.message}</p>
                                                <p className="text-xs text-slate-400">{notification.time}</p>
                                            </div>
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {!notification.read && (
                                                    <button
                                                        onClick={() => handleMarkAsRead(notification.id)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="Mark as read"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(notification.id)}
                                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                                <Bell size={32} className="text-slate-400" />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2">No notifications</h3>
                            <p className="text-slate-500">
                                {filter === 'unread'
                                    ? "You&apos;re all caught up! No unread notifications."
                                    : "You don&apos;t have any notifications yet."}
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </RiderLayout>
    );
}
