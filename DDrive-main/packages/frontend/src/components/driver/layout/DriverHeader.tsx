
import React, { useState, useRef, useEffect } from 'react';
import { Menu, PanelLeftClose, Bell, User, Moon, Sun, Trash2, X, Shield, ChevronRight } from 'lucide-react';

import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useRouter } from 'next/router';

interface DriverHeaderProps {
    onMenuClick: () => void;
    onProfileClick?: () => void;
    sidebarOpen?: boolean;
}

export const DriverHeader: React.FC<DriverHeaderProps> = ({ onMenuClick, onProfileClick, sidebarOpen }) => {
    const router = useRouter();
    const { user } = useAuth() || {};
    const { theme, setTheme } = useTheme();

    // Notification State
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef<HTMLDivElement>(null);
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Document Verified', message: 'Your Driving License has been verified successfully.', time: '2h ago', read: false },
        { id: 2, title: 'High Demand', message: 'Surge pricing is active in Hitech City.', time: '4h ago', read: false },
    ]);
    const [selectedNotification, setSelectedNotification] = useState<{ id: number, title: string, message: string, time: string, read: boolean } | null>(null);

    // Hydration-safe Greeting and Name
    const [greeting, setGreeting] = useState('');
    const [typedName, setTypedName] = useState('');
    const [showCursor, setShowCursor] = useState(true);

    // Main Effect: Handle Greeting and Name Typing
    useEffect(() => {
        // 1. Set Greeting based on Client Time
        const hour = new Date().getHours();
        setGreeting(hour < 12 ? 'Good morning,' : hour < 18 ? 'Good afternoon,' : 'Good evening,');

        // 2. Resolve Name
        const rawName = user?.name || 'Raju Bhai'; // Default fallback for driver
        const finalName = rawName;

        // 3. Start Typing Logic
        let currentText = '';
        let index = 0;

        // Reset
        setTypedName('');
        setShowCursor(true);

        const typingInterval = setInterval(() => {
            if (index < finalName.length) {
                currentText += finalName.charAt(index);
                setTypedName(currentText);
                index++;
            } else {
                clearInterval(typingInterval);
                // Hide cursor after a delay
                setTimeout(() => setShowCursor(false), 1000);
            }
        }, 100);

        return () => clearInterval(typingInterval);
    }, [user]);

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

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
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

    const handleProfileClick = () => {
        // If a handler is provided, use it, otherwise navigate to profile
        if (onProfileClick) {
            onProfileClick();
        } else {
            router.push('/driver/profile');
        }
    };

    return (
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Left: Greeting & Name */}
                <div className="flex items-center gap-4">
                    {/* Mobile Menu Toggle - Visible only on small screens if logic permits */}
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        <Menu size={20} />
                    </button>

                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase h-3 mb-0.5">{greeting}</span>
                        <span className="text-lg font-bold text-[#001F3F] dark:text-white leading-none flex items-center h-5">
                            {typedName}
                            <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} ml-0.5 w-[2px] h-4 bg-[#001F3F] dark:bg-white inline-block`}></span>
                        </span>
                    </div>
                </div>

                {/* Right: Actions & Profile */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="w-9 h-9 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors rounded-full"
                    >
                        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>

                    {/* Notification Bell & Popup */}
                    <div className="relative" ref={notificationRef}>
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="w-9 h-9 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors relative rounded-full"
                        >
                            <Bell size={18} />
                            {unreadCount > 0 && (
                                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
                            )}
                        </button>

                        {/* Notification Popup */}
                        {showNotifications && (
                            <div className="absolute top-12 right-0 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
                                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900">
                                    <h3 className="font-bold text-slate-900 dark:text-white">Notifications</h3>
                                    {notifications.length > 0 && (
                                        <button onClick={clearAllNotifications} className="text-xs font-bold text-slate-500 hover:text-red-500">Clear All</button>
                                    )}
                                </div>
                                <div className="max-h-[300px] overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="p-8 text-center text-slate-400">No new notifications</div>
                                    ) : (
                                        notifications.map((notif) => (
                                            <div key={notif.id} className="p-4 border-b border-slate-50 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" onClick={() => markAsRead(notif.id)}>
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className={`text-sm ${notif.read ? 'text-slate-500 font-medium' : 'text-slate-900 dark:text-white font-bold'}`}>{notif.title}</h4>
                                                    <span className="text-[10px] text-slate-400">{notif.time}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{notif.message}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
                                    <button
                                        onClick={() => {
                                            setShowNotifications(false);
                                            router.push('/driver/notifications');
                                        }}
                                        className="w-full py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors flex items-center justify-center gap-2"
                                    >
                                        View More Notifications <ChevronRight size={12} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Profile Section - Updated to handle click */}
                    <button
                        onClick={handleProfileClick}
                        className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden hover:opacity-80 transition-opacity rounded-full border border-slate-200 dark:border-slate-700 shadow-sm cursor-pointer"
                        title="View Profile"
                    >
                        {user?.photo ? (
                            <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User size={20} className="text-slate-400" />
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};
