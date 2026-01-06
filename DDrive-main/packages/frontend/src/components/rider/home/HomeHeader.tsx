import React, { useState, useRef, useEffect } from 'react';
import { Menu, PanelLeftClose, Bell, User, Moon, Sun, Trash2, X, Check, Search } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { api } from '@/services/api';

interface HomeHeaderProps {
    onMenuClick: () => void;
    onProfileClick?: () => void;
    sidebarOpen?: boolean;
    showSearch?: boolean;
}

export const HomeHeader: React.FC<HomeHeaderProps> = ({ onMenuClick, onProfileClick, sidebarOpen }) => {
    const { user } = useAuth() || {};
    const { theme, setTheme } = useTheme();

    // Notification State
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef<HTMLDivElement>(null);
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Ride Scheduled', message: 'Your ride with Rajesh is scheduled for 5:30 PM today.', time: '10m ago', read: false },
        { id: 2, title: '50% Off Promo', message: 'Use code AUTO50 for 50% off your next ride up to ₹50.', time: '2h ago', read: false },
        { id: 3, title: 'Welcome to D-Drive', message: 'Please verify your profile details to start booking rides.', time: '1d ago', read: true },
    ]);
    const [selectedNotification, setSelectedNotification] = useState<{ id: number, title: string, message: string, time: string, read: boolean } | null>(null);

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning,' : hour < 18 ? 'Good afternoon,' : 'Good evening,';
    const userName = user?.name?.split(' ')[0] || 'Rider';

    // Click outside handler for notifications
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleTheme = async () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        try {
            // Using centralized API service which points to the correct backend port (4000)
            // and handles headers/auth if needed.
            // Assuming the endpoint '/users/1/preferences' exists relative to API_BASE_URL
            await api.put('/users/1/preferences', { theme: newTheme });
        } catch (error) {
            console.error('Failed to sync theme preference:', error);
        }
    };

    const markAsRead = (id: number) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const deleteNotification = (id: number) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const clearAllNotifications = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="h-16 px-8 flex items-center justify-between">
                {/* Left: Menu & Logo */}
                <div className="flex items-center gap-4 lg:hidden">
                    <button
                        onClick={onMenuClick}
                        className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        {sidebarOpen ? <PanelLeftClose size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
                    </button>

                    <div className="flex items-center h-full">
                        <img
                            src="/ddrive-logo-H.png"
                            alt="D-Drive"
                            className="h-12 w-auto object-contain dark:brightness-0 dark:invert dark:opacity-90"
                        />
                    </div>
                </div>

                {/* Center: Spacer (Search Removed) */}
                <div className="flex-1 hidden md:block" />

                {/* Right: Actions & Greeting */}
                <div className="flex items-center gap-4 ml-6">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-full"
                    >
                        {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>

                    {/* Notification Bell & Popup */}
                    <div className="relative" ref={notificationRef}>
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="w-10 h-10 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors relative rounded-full"
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
                            )}
                        </button>

                        {/* Notification Popup */}
                        {showNotifications && (
                            <div className="absolute top-12 right-0 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                                {selectedNotification ? (
                                    // Detail View
                                    <div className="flex flex-col h-full max-h-[400px]">
                                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 bg-slate-50/50 dark:bg-slate-900">
                                            <button
                                                onClick={() => setSelectedNotification(null)}
                                                className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors"
                                            >
                                                <X size={16} className="text-slate-500 dark:text-slate-400" />
                                            </button>
                                            <h3 className="font-bold text-slate-900 dark:text-white">Message Details</h3>
                                        </div>
                                        <div className="p-6 overflow-y-auto">
                                            <div className="mb-4">
                                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{selectedNotification.title}</h2>
                                                <span className="text-xs text-slate-400 font-medium">{selectedNotification.time}</span>
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                                                {selectedNotification.message}
                                            </p>
                                        </div>
                                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/50 flex justify-end">
                                            <button
                                                onClick={() => {
                                                    deleteNotification(selectedNotification.id);
                                                    setSelectedNotification(null);
                                                }}
                                                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={14} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // List View
                                    <>
                                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900">
                                            <h3 className="font-bold text-slate-900 dark:text-white">Notifications ({notifications.length})</h3>
                                            {notifications.length > 0 && (
                                                <button
                                                    onClick={clearAllNotifications}
                                                    className="text-xs font-medium text-slate-500 hover:text-red-500 transition-colors"
                                                >
                                                    Clear all
                                                </button>
                                            )}
                                        </div>
                                        <div className="max-h-[400px] overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-8 text-center text-slate-400 dark:text-slate-500">
                                                    <Bell size={32} className="mx-auto mb-3 opacity-20" />
                                                    <p className="text-sm">No new notifications</p>
                                                </div>
                                            ) : (
                                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                                    {notifications.map((notif) => (
                                                        <div
                                                            key={notif.id}
                                                            onClick={() => {
                                                                markAsRead(notif.id);
                                                                setSelectedNotification(notif);
                                                            }}
                                                            className={`
                                                                p-4 cursor-pointer transition-colors group relative
                                                                ${!notif.read
                                                                    ? 'bg-blue-50/40 dark:bg-blue-900/20 hover:bg-blue-50/60 dark:hover:bg-blue-900/30'
                                                                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 opacity-90'
                                                                }
                                                            `}
                                                        >
                                                            <div className="flex gap-3">
                                                                <div className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 shadow-sm ${!notif.read ? 'bg-blue-600 animate-pulse' : 'bg-transparent'}`}></div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex justify-between items-start mb-1">
                                                                        <h4 className={`text-sm truncate ${!notif.read ? 'font-bold text-slate-900 dark:text-white' : 'font-semibold text-slate-500 dark:text-slate-400'}`}>
                                                                            {notif.title}
                                                                        </h4>
                                                                        <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{notif.time}</span>
                                                                    </div>
                                                                    <p className={`text-xs leading-relaxed mb-2 line-clamp-2 ${!notif.read ? 'text-slate-700 dark:text-slate-200 font-medium' : 'text-slate-400 dark:text-slate-500'}`}>
                                                                        {notif.message}
                                                                    </p>
                                                                    <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                        <button
                                                                            onClick={(e) => { e.stopPropagation(); deleteNotification(notif.id); }}
                                                                            className="flex items-center gap-1 text-[10px] font-medium text-slate-400 hover:text-red-500 transition-colors"
                                                                        >
                                                                            <Trash2 size={12} /> Delete
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="hidden sm:flex flex-col items-end animate-in fade-in slide-in-from-right-4 duration-500">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase">{greeting}</span>
                        <span className="text-base font-bold text-slate-900 dark:text-white leading-none">{userName}</span>
                    </div>

                    <button
                        onClick={onProfileClick}
                        className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden hover:opacity-80 transition-opacity rounded-full border border-transparent dark:border-slate-700"
                    >
                        {user?.photo ? (
                            <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User size={20} className="text-slate-600 dark:text-slate-300" />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};
