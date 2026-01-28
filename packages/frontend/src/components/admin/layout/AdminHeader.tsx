import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Bell, Search, HelpCircle, X, FileText, ExternalLink, Moon, Sun, User } from 'lucide-react';
import { ThemeToggleIcon } from '@/components/ui/ThemeToggleIcon';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';
import DDriveLogo from '@/utils/ddrive-logo.svg';

export const AdminHeader: React.FC = () => {
    const [showNotifications, setShowNotifications] = React.useState(false);
    const [hasUnread, setHasUnread] = React.useState(true);
    const [expandedId, setExpandedId] = React.useState<number | null>(null);
    const [showDocs, setShowDocs] = React.useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const initialNotifications = [
        { id: 1, title: 'New Booking', message: 'New booking request from Alice', details: 'Customer Alice Smith has requested a Premium ride from Indiranagar to Airport Terminal 1. Estimated fare: ₹850. Trip ID: #TRP-8892.', time: '5m ago', type: 'booking' },
        { id: 2, title: 'Driver Verify', message: 'Driver John Doe uploaded docs', details: 'Applicant John Doe has submitted his Driving License and Vehicle Registration (KA-01-AB-1234) for verification. Please review the documents.', time: '1h ago', type: 'alert' },
        { id: 3, title: 'System', message: 'System maintenance scheduled', details: 'Scheduled system maintenance is planned for tonight from 02:00 AM to 04:00 AM to upgrade database clusters. Services might be intermittent.', time: '2h ago', type: 'system' }
    ];

    const moreNotifications = [
        { id: 4, title: 'Payment Received', message: 'Payment of ₹450 from Bob', details: 'Payment ID #PAY-9981 confirmed from user Bob for Trip #TRP-8822. Amount credited to driver wallet.', time: '3h ago', type: 'booking' },
        { id: 5, title: 'New Driver', message: 'New driver registration: Sarah', details: 'New driver registration request received from Sarah Connor. Vehicle: Hyundai Creta (KA-05-XY-9876). Location: Koramangala.', time: '5h ago', type: 'alert' },
        { id: 6, title: 'Feedback', message: '5-star rating from User #123', details: 'User #123 gave a 5-star rating for their recent ride with driver James Wilson. Comment: "Excellent driving and very polite!"', time: '1d ago', type: 'system' },
    ];

    const [notificationList, setNotificationList] = React.useState(initialNotifications);

    const handleMarkAllRead = () => {
        setHasUnread(false);
    };

    const handleViewMore = () => {
        // Prevent adding duplicates if already added
        if (notificationList.length <= initialNotifications.length) {
            setNotificationList([...notificationList, ...moreNotifications]);
        }
    };

    const DocsModal = () => {
        if (!showDocs || !mounted) return null;

        return createPortal(
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100/50 dark:bg-blue-900/20 rounded-lg">
                                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">Platform Documentation</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Quick reference guide for administrators.</p>
                            </div>
                        </div>
                        <button onClick={() => setShowDocs(false)} className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-white dark:bg-slate-900">
                        <section>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">1</span>
                                General Configuration
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3 ml-8">
                                The <strong>General</strong> tab allows you to configure basic platform identity settings.
                                Enabling <em>Maintenance Mode</em> will temporarily prevent new user logins and bookings, essentially "pausing" the platform for updates.
                            </p>
                            <div className="ml-8 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/50 rounded-lg text-xs text-amber-800 dark:text-amber-200">
                                <strong>Note:</strong> Changes to the Platform Name will be reflected across all user emails and app headers immediately.
                            </div>
                        </section>

                        <section>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">2</span>
                                Fares & Pricing Model
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3 ml-8">
                                Control your revenue stream here. The <strong>Base Fare</strong> is the minimum cost for any ride.
                                The <strong>Platform Fee</strong> is the percentage deducted from Driver earnings as your commission.
                            </p>
                            <ul className="ml-8 list-disc list-inside text-sm text-slate-600 dark:text-slate-300 space-y-1">
                                <li><strong>Base Fare:</strong> Fixed starting cost (e.g., ₹40).</li>
                                <li><strong>Per Km Rate:</strong> Variable cost added per kilometer distance.</li>
                                <li><strong>Commission:</strong> % retained by the platform from the total ride cost.</li>
                            </ul>
                        </section>

                        <section>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">3</span>
                                Managing Payouts
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed ml-8">
                                Drivers can request payouts once their wallet balance exceeds the <strong>Minimum Withdrawal Amount</strong> set in the Pricing tab.
                                Ensure this limit is sustainable for your transaction fees.
                            </p>
                        </section>
                    </div>

                    <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                        <a
                            href="https://example.com/help"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-1"
                        >
                            Visit Full Help Center <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                            onClick={() => setShowDocs(false)}
                            className="px-4 py-2 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                            Close Guide
                        </button>
                    </div>
                </div>
            </div>,
            document.body
        );
    };

    const { user } = useAuth() || {};
    const { theme, setTheme } = useTheme();

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning,' : hour < 18 ? 'Good afternoon,' : 'Good evening,';
    const userName = user?.name?.split(' ')[0] || 'Admin';

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 px-8 flex items-center justify-between transition-all">
            <DocsModal />

            {/* Logo */}
            <div className="flex items-center gap-2 mr-6">
                <Link href="/" className="flex items-center gap-2">
                    <img
                        src="/logo.png"
                        alt="D-Drive"
                        className="w-10 h-10 object-contain"
                    />
                </Link>
            </div>

            {/* Left: Search Bar (Global) */}
            <div className="flex-1 max-w-xl hidden md:block">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 group-focus-within:text-blue-500 dark:group-focus-within:text-blue-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for drivers, users, or trip IDs..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 focus:border-blue-400 dark:focus:border-blue-700 focus:bg-white dark:focus:bg-slate-900 transition-all shadow-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                        <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-600">CTRL</kbd>
                        <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-600">K</kbd>
                    </div>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-4 ml-6">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="w-10 h-10 flex items-center justify-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <ThemeToggleIcon isDark={theme === 'dark'} />
                </button>

                {/* Quick Help */}
                <button
                    onClick={() => setShowDocs(true)}
                    className="p-2.5 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition-colors relative"
                >
                    <HelpCircle className="w-5 h-5" />
                </button>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`p-2.5 rounded-full transition-colors relative ${showNotifications ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200'}`}
                    >
                        <Bell className="w-5 h-5" />
                        {hasUnread && (
                            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse"></span>
                        )}
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-50">
                            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Notifications</h3>
                                <button
                                    onClick={handleMarkAllRead}
                                    className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={!hasUnread}
                                >
                                    Mark Read
                                </button>
                            </div>
                            <div className="max-h-[300px] overflow-y-auto">
                                {notificationList.map((notif) => {
                                    const isExpanded = expandedId === notif.id;
                                    return (
                                        <div
                                            key={notif.id}
                                            onClick={() => setExpandedId(isExpanded ? null : notif.id)}
                                            className={`p-4 border-b border-slate-50 dark:border-slate-800 transition-colors cursor-pointer group ${isExpanded ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${notif.type === 'booking' ? 'bg-blue-500' : notif.type === 'alert' ? 'bg-orange-500' : 'bg-slate-400'}`}></div>
                                                <div className="flex-1">
                                                    <p className={`text-sm font-semibold transition-colors ${isExpanded ? 'text-blue-700 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400'}`}>{notif.title}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{notif.message}</p>
                                                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">{notif.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Divider */}
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

                {/* Greeting & Profile */}
                <div className="hidden sm:flex flex-col items-end animate-in fade-in slide-in-from-right-4 duration-500">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase">{greeting}</span>
                    <span className="text-base font-bold text-slate-900 dark:text-white leading-none">{userName}</span>
                </div>

                <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 overflow-hidden">
                    {user?.photo ? (
                        <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <User className="text-slate-600 dark:text-slate-300 w-5 h-5" />
                    )}
                </div>
            </div>
        </header>
    );
};
