import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { User, Bell, Shield, FileText, LogOut, ChevronRight, Smartphone, Trash2, Globe, Lock, CreditCard, HelpCircle } from 'lucide-react';
import { useRouter } from 'next/router';

export default function DriverSettings() {
    const router = useRouter();
    const [notifications, setNotifications] = useState({
        rides: true,
        earnings: true,
        safety: true,
        updates: false
    });

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <DriverLayout>
            {/* Full Width Container - No side padding */}
            <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-emerald-50/20 dark:from-slate-950 dark:to-emerald-950/20">
                <div className="w-full">
                    {/* Header */}
                    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b-2 border-emerald-200 dark:border-emerald-900/30 p-8">
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Settings</h1>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Manage your account and preferences</p>
                    </div>

                    {/* Account Section */}
                    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b-2 border-emerald-200 dark:border-emerald-900/30 p-8">
                        <h2 className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-6">Account</h2>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <User size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Profile Information</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Update your personal details</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>

                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <FileText size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Documents</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Manage your verification documents</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>

                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <CreditCard size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Payment Methods</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Manage bank accounts & UPI</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>
                        </div>
                    </div>

                    {/* Notifications Section */}
                    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b-2 border-emerald-200 dark:border-emerald-900/30 p-8">
                        <h2 className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-6">Notifications</h2>
                        <div className="space-y-3">
                            {[
                                { key: 'rides' as const, label: 'Ride Requests', desc: 'Get notified about new ride requests' },
                                { key: 'earnings' as const, label: 'Earnings Updates', desc: 'Daily and weekly earnings summary' },
                                { key: 'safety' as const, label: 'Safety Alerts', desc: 'Important safety notifications' },
                                { key: 'updates' as const, label: 'App Updates', desc: 'New features and improvements' }
                            ].map(item => (
                                <div key={item.key} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                            <Bell size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                                        </div>
                                    </div>
                                    <ToggleSwitch checked={notifications[item.key]} onChange={() => toggleNotification(item.key)} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Privacy & Security */}
                    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b-2 border-emerald-200 dark:border-emerald-900/30 p-8">
                        <h2 className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-6">Privacy & Security</h2>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <Lock size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Change Password</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Update your account password</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>

                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <Shield size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Privacy Settings</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Control your data sharing</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>
                        </div>
                    </div>

                    {/* Support */}
                    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-b-2 border-emerald-200 dark:border-emerald-900/30 p-8">
                        <h2 className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest mb-6">Support</h2>
                        <div className="space-y-3">
                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <HelpCircle size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Help Center</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">FAQs and support articles</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>

                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-emerald-200 dark:hover:border-emerald-900/50 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-900/50">
                                        <Globe size={18} className="text-emerald-700 dark:text-emerald-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">About</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">App version & legal info</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-400 group-hover:text-emerald-600 transition-colors" />
                            </button>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-8">
                        <h2 className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-widest mb-6">Danger Zone</h2>
                        <div className="space-y-3">
                            <button
                                onClick={() => router.push('/')}
                                className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 flex items-center justify-center border border-red-200 dark:border-red-900/50">
                                        <LogOut size={18} className="text-red-600 dark:text-red-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-red-600 dark:text-red-400">Logout</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Sign out of your account</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-red-400" />
                            </button>

                            <button className="w-full flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 flex items-center justify-center border border-red-200 dark:border-red-900/50">
                                        <Trash2 size={18} className="text-red-600 dark:text-red-400" strokeWidth={2.5} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-red-600 dark:text-red-400">Delete Account</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Permanently delete your account</p>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-red-400" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DriverLayout>
    );
}

// Slide Toggle Switch Component (minimal & professional)
const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => {
    return (
        <label className="relative inline-block cursor-pointer">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="appearance-none h-6 w-11 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full relative cursor-pointer transition-all duration-300
                before:content-[''] before:block before:h-4 before:w-4 before:absolute before:top-1/2 before:-translate-y-1/2 before:rounded-full
                before:bg-red-600 before:transition-all before:duration-300 before:ease-in-out
                before:left-[0.15rem]
                checked:before:bg-emerald-700 checked:before:left-[calc(100%-1rem-0.15rem)]"
            />
        </label>
    );
};
