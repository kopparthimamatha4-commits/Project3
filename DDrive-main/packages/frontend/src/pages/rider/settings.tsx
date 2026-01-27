import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Bell, Lock, Globe, Moon, Shield, ChevronRight, LogOut,
    User, Mail, Smartphone, Eye, AlertTriangle, Check, X,
    ChevronDown, ChevronUp, MapPin, CreditCard, Share2
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';
import { useRouter } from 'next/router';

export default function RiderSettings() {
    const router = useRouter();
    const { logout } = useAuth();

    // State
    const [pushNotif, setPushNotif] = useState(true);
    const [emailNotif, setEmailNotif] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [locationServices, setLocationServices] = useState(true);

    // Modal States
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const Toggle = ({ checked, onChange }: { checked: boolean, onChange: (v: boolean) => void }) => (
        <button
            onClick={(e) => {
                e.stopPropagation();
                onChange(!checked);
            }}
            className={`w-9 h-5 rounded-full relative transition-colors ${checked ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
            <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all shadow-sm ${checked ? 'left-[20px]' : 'left-0.5'}`} />
        </button>
    );

    const SettingsSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 last:border-0 relative z-10">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">{title}</h2>
            <div className="space-y-3">
                {children}
            </div>
        </div>
    );

    const SettingsItem = ({
        icon: Icon,
        label,
        desc,
        action,
        onClick,
        isDestructive = false
    }: {
        icon: any,
        label: string,
        desc?: string,
        action?: React.ReactNode,
        onClick?: () => void,
        isDestructive?: boolean
    }) => (
        <div
            onClick={onClick}
            className={`p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer group backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50 ${isDestructive ? 'hover:bg-red-50 dark:hover:bg-red-900/10 hover:border-red-200 dark:hover:border-red-800' : ''}`}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isDestructive
                        ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-white dark:group-hover:bg-slate-700 shadow-sm'
                        }`}>
                        <Icon size={18} />
                    </div>
                    <div>
                        <p className={`text-sm font-semibold ${isDestructive ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white'}`}>
                            {label}
                        </p>
                        {desc && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{desc}</p>}
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {action}
                    {!action && <ChevronRight size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-slate-500 dark:group-hover:text-slate-400 transition-colors" />}
                </div>
            </div>
        </div>
    );

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="relative p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                    <div className="relative z-10">
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Manage your preferences and security
                        </p>
                    </div>

                    {/* Polished Premium Wave Blob */}
                    <div className="absolute top-0 right-0 h-full w-1/2 pointer-events-none overflow-hidden">
                        <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full absolute top-0 right-0 text-sky-100/50 dark:text-sky-900/20 fill-current">
                            <defs>
                                <linearGradient id="header-gradient-settings" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: 'rgb(224 242 254)' }} />
                                    <stop offset="100%" style={{ stopColor: 'rgb(219 234 254)' }} />
                                </linearGradient>
                            </defs>
                            <path d="M500 0H0C20 60 120 180 280 140C400 110 460 200 500 200V0Z" fill="url(#header-gradient-settings)" />
                        </svg>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-5 pb-20">
                    {/* Main Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 relative overflow-hidden">

                        {/* Interactive Blobs to match Driver Help Style */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -ml-16 -mt-16 pointer-events-none"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -mr-16 -mb-16 pointer-events-none"></div>

                        {/* Profile Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-400 border-2 border-white dark:border-slate-800 shadow-sm font-bold text-xl relative">
                                        RK
                                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Rajesh Kumar</h2>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">+91 98765 43210</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 flex items-center gap-1">
                                                ★ 4.8 Rating
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 text-xs font-bold transition-colors">
                                    Edit Profile
                                </button>
                            </div>
                        </div>

                        {/* App Preferences */}
                        <SettingsSection title="App Preferences">
                            <SettingsItem
                                icon={Bell}
                                label="Push Notifications"
                                desc="Ride updates & promo offers"
                                action={<Toggle checked={pushNotif} onChange={setPushNotif} />}
                            />
                            <SettingsItem
                                icon={Globe}
                                label="Language"
                                desc="English (United States)"
                                action={
                                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                                        EN <ChevronDown size={12} />
                                    </span>
                                }
                            />
                            <SettingsItem
                                icon={Moon}
                                label="Dark Mode"
                                desc="Switch app appearance"
                                action={<Toggle checked={darkMode} onChange={setDarkMode} />}
                            />
                        </SettingsSection>

                        {/* Security */}
                        <SettingsSection title="Security & Privacy">
                            <SettingsItem
                                icon={Lock}
                                label="Change Password"
                                desc="Last updated: 2 months ago"
                            />
                            <SettingsItem
                                icon={Shield}
                                label="Two-Factor Authentication"
                                desc="Add an extra layer of security"
                                action={
                                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                                        Active
                                    </span>
                                }
                            />
                            <SettingsItem
                                icon={MapPin}
                                label="Location Services"
                                desc="Manage location permissions"
                                action={<Toggle checked={locationServices} onChange={setLocationServices} />}
                            />
                            <SettingsItem
                                icon={Share2}
                                label="Trusted Contacts"
                                desc="Manage SOS contacts"
                            />
                        </SettingsSection>

                        {/* Actions */}
                        <SettingsSection title="Account Actions">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <SettingsItem
                                    icon={LogoutDoorIcon}
                                    label="Sign Out"
                                    desc="Log out from this device"
                                    onClick={() => setShowLogoutModal(true)}
                                    isDestructive
                                />
                                <SettingsItem
                                    icon={AlertTriangle}
                                    label="Delete Account"
                                    desc="Permanently remove your data"
                                    isDestructive
                                    onClick={() => setShowDeleteModal(true)}
                                />
                            </div>
                        </SettingsSection>
                    </div>
                </div>
            </div>

            {/* Logout Modal */}
            {showLogoutModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Confirm Logout</h3>
                        </div>
                        <div className="p-6">
                            <div className="text-center py-4">
                                <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4 group">
                                    <LogoutDoorIcon className="w-8 h-8 text-red-600 dark:text-red-400" />
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                                    Are you sure you want to log out?
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            logout();
                                            router.push('/login');
                                        }}
                                        className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                                    >
                                        Log Out
                                    </button>
                                    <button
                                        onClick={() => setShowLogoutModal(false)}
                                        className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Account Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                        <div className="p-6 relative z-10">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4 text-red-600 dark:text-red-400">
                                <AlertTriangle size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Delete Account?</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                                This action is permanent and cannot be undone. All your ride history and wallet balance will be lost.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        // Handle delete logic
                                        setShowDeleteModal(false);
                                    }}
                                    className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

RiderSettings.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
