import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, Clock, CreditCard, Settings, HelpCircle, LogOut, User, Tag, Trash2, Shield, Gift, Bell } from 'lucide-react';
import { useAuthContext } from '../../../context/AuthContext';

export const RiderSidebar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const router = useRouter();
    const { user } = useAuthContext() || {};

    const menuItems = [
        { icon: Home, label: 'Home', href: '/rider/dashboard' },
        { icon: User, label: 'Profile Settings', href: '/rider/profile' },
        { icon: Clock, label: 'Trips', href: '/rider/history' },
        { icon: CreditCard, label: 'Wallet', href: '/rider/wallet' },
        { icon: Tag, label: 'Promo Codes', href: '/rider/promos' },
        { icon: Gift, label: 'Refer & Earn', href: '/rider/referrals' },
        { icon: Bell, label: 'Notifications', href: '/rider/notifications' },
        { icon: Shield, label: 'Safety', href: '/rider/safety' },
        { icon: Settings, label: 'Settings', href: '/rider/settings' },
        { icon: HelpCircle, label: 'Support', href: '/rider/support' },
    ];

    const handleLogout = () => {
        // Implement logout logic here
        router.push('/login');
    };

    const handleDeleteAccount = () => {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            // Implement delete account logic
            router.push('/');
        }
    };

    return (
        <div className="h-full w-full bg-white flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <User size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900">{user?.name || 'Rider'}</h3>
                        <p className="text-xs text-slate-500">View Profile</p>
                    </div>
                </div>
                <button onClick={onClose} className="lg:hidden p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <button onClick={onClose} className="hidden lg:block p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="9" y1="3" x2="9" y2="21"></line>
                        <path d="M15 9l-3 3 3 3"></path>
                    </svg>
                </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
                <nav className="px-3 space-y-1">
                    {menuItems.map((item) => {
                        const isActive = router.pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`
                                        flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all
                                        ${isActive
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                                    `}
                            >
                                <item.icon size={22} strokeWidth={1.5} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-6 px-3">
                    <div className="h-px bg-slate-100 mb-6 mx-4"></div>
                    <button
                        onClick={handleDeleteAccount}
                        className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                        <Trash2 size={22} strokeWidth={1.5} />
                        Delete Account
                    </button>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                    >
                        <LogOut size={22} strokeWidth={1.5} />
                        Logout
                    </button>
                </div>
            </div>

            <div className="p-4 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-400">D-Drive v1.0.0</p>
            </div>
        </div>
    );
};
