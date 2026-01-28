import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaChevronRight, FaStar } from 'react-icons/fa'; // Keeping Chevron/Star as they are small UI elements
import {
    IconlyProfile, IconlyCar, IconlyWallet, IconlyDiscount,
    IconlyShield, IconlyNotification, IconlySupport, IconlySetting, IconlyLogout
} from '@/components/common/IconlyIcons';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';

export default function AccountPage() {
    const router = useRouter();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const menuItems = [
        { icon: IconlyProfile, label: 'Profile Details', sub: 'View profile', route: '/rider/account/profile-details' },
        { icon: IconlyCar, label: 'My Vehicles', sub: 'Manage your vehicles', route: '/rider/account/vehicles' },
        { icon: IconlyWallet, label: 'Payment', sub: 'Wallets, Cards, UPI', route: '/rider/account/payment' },
        { icon: IconlyDiscount, label: 'Refer & Earn', sub: 'Rewards', route: '/rider/account/referrals' },
        { icon: IconlyShield, label: 'Safety', sub: 'Emergency contacts', route: '/rider/account/safety' },
        { icon: IconlyNotification, label: 'Notifications', sub: 'Manage alerts', route: '/rider/account/notifications' },
        { icon: IconlySupport, label: 'Help & Support', sub: 'FAQs', route: '/rider/account/help' },
        { icon: IconlySetting, label: 'Settings', sub: 'App preferences', route: '/rider/account/settings' },
    ];

    const handleLogout = () => {
        // Clear tokens etc
        router.push('/login'); // Mock logout
    };

    return (
        <RiderLayout showHeader={false}>
            <div className={`min-h-screen bg-white pb-24 font-sans ${showLogoutModal ? 'blur-sm' : ''}`}>
                {/* Simple Title */}
                <div className="pt-6 px-5 mb-4">
                    <h1 className="text-xl font-bold text-slate-900">Account</h1>
                </div>

                {/* Profile Header - Minimal */}
                <div
                    onClick={() => router.push('/rider/account/profile-details')}
                    className="mx-5 mb-8 flex items-center gap-4 cursor-pointer active:opacity-70 transition-opacity"
                >
                    <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0 overflow-hidden border border-slate-100">
                        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h2 className="text-lg font-bold text-slate-900 truncate">John Doe</h2>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                            <span className="truncate">+91 98765 43210</span>
                            <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                            <span className="flex items-center gap-0.5 text-slate-900 font-bold"><FaStar size={10} className="text-yellow-500" /> 4.8</span>
                        </div>
                    </div>
                </div>

                {/* Menu List - Clean & Flat */}
                <div className="px-5">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => router.push(item.route)}
                            className="w-full flex items-center gap-4 py-4 border-b border-slate-50 last:border-0 group active:opacity-60"
                        >
                            <div className="text-slate-400 group-hover:text-slate-900 transition-colors">
                                <item.icon size={22} />
                            </div>
                            <div className="flex-1 text-left">
                                <div className="text-sm font-semibold text-slate-800">{item.label}</div>
                            </div>
                            <FaChevronRight size={10} className="text-slate-200" />
                        </button>
                    ))}

                    {/* Logout Link */}
                    <button
                        onClick={() => setShowLogoutModal(true)}
                        className="w-full flex items-center gap-4 py-4 mt-4 active:opacity-60 group"
                    >
                        <div className="text-slate-400 group-hover:text-red-500 transition-colors">
                            <LogoutDoorIcon className="w-[22px] h-[22px]" />
                        </div>
                        <div className="text-sm font-semibold text-red-500">Log Out</div>
                    </button>
                </div>

                <div className="mt-10 mb-8 text-[10px] text-center text-slate-300 font-medium uppercase tracking-widest">
                    Version 4.5.2
                </div>
            </div>

            {/* Logout Confirmation Modal - Minimal */}
            {showLogoutModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)}></div>
                    <div className="bg-white w-full max-w-[280px] rounded-2xl p-6 relative z-10 animate-in zoom-in-95 duration-200 shadow-xl text-center">
                        <h3 className="text-lg font-bold text-slate-900 mb-2">Log out?</h3>
                        <p className="text-xs text-slate-500 mb-6">Are you sure you want to sign out?</p>
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleLogout}
                                className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm shadow-lg shadow-slate-200 active:scale-[0.98] transition-transform"
                            >
                                Yes, Log Out
                            </button>
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="w-full py-3 rounded-xl bg-white text-slate-900 border border-slate-100 font-bold text-sm active:bg-slate-50"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </RiderLayout>
    );
}
