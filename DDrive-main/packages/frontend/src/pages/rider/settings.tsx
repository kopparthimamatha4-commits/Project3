import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Settings as SettingsIcon, Bell, Lock, Globe, Moon, Sun, Shield,
    ChevronRight, Check, X, Trash2, LogOut, User, AlertCircle
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';
import { useRouter } from 'next/router';

export default function RiderSettings() {
    const router = useRouter();
    const { logout } = useAuth();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordChanged, setPasswordChanged] = useState(false);

    // Settings state
    const [pushNotifications, setPushNotifications] = useState(true);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [smsNotifications, setSmsNotifications] = useState(false);
    const [rideUpdates, setRideUpdates] = useState(true);
    const [promotions, setPromotions] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [language, setLanguage] = useState('en');
    const [twoFactor, setTwoFactor] = useState(false);

    // Password form
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleChangePassword = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            alert('Please fill all fields');
            return;
        }
        if (newPassword !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        setPasswordChanged(true);
        setTimeout(() => {
            setPasswordChanged(false);
            setShowPasswordModal(false);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        }, 2000);
    };

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    const handleDeleteAccount = () => {
        // In real app, call API to delete account
        alert('Account deletion requested. You will receive a confirmation email.');
        setShowDeleteModal(false);
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Manage your app preferences and account
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">

                        {/* Notifications Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-2 mb-4">
                                <Bell size={18} className="text-blue-600 dark:text-blue-400" />
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</h2>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Push Notifications</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Receive push notifications on your device</p>
                                    </div>
                                    <button
                                        onClick={() => setPushNotifications(!pushNotifications)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${pushNotifications ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${pushNotifications ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Email Notifications</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Receive updates via email</p>
                                    </div>
                                    <button
                                        onClick={() => setEmailNotifications(!emailNotifications)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${emailNotifications ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${emailNotifications ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">SMS Notifications</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Receive SMS for important updates</p>
                                    </div>
                                    <button
                                        onClick={() => setSmsNotifications(!smsNotifications)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${smsNotifications ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${smsNotifications ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Ride Updates</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Get notified about ride status changes</p>
                                    </div>
                                    <button
                                        onClick={() => setRideUpdates(!rideUpdates)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${rideUpdates ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${rideUpdates ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Promotions & Offers</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Receive promotional notifications</p>
                                    </div>
                                    <button
                                        onClick={() => setPromotions(!promotions)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${promotions ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${promotions ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Appearance Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-2 mb-4">
                                <Moon size={18} className="text-blue-600 dark:text-blue-400" />
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Appearance</h2>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Dark Mode</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Use dark theme across the app</p>
                                    </div>
                                    <button
                                        onClick={() => setDarkMode(!darkMode)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Language Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-2 mb-4">
                                <Globe size={18} className="text-blue-600 dark:text-blue-400" />
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Language & Region</h2>
                            </div>
                            <div className="space-y-3">
                                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Language</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">English</p>
                                    </div>
                                    <ChevronRight size={18} className="text-slate-400" />
                                </button>
                            </div>
                        </div>

                        {/* Security Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-2 mb-4">
                                <Shield size={18} className="text-blue-600 dark:text-blue-400" />
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Security & Privacy</h2>
                            </div>
                            <div className="space-y-3">
                                <button
                                    onClick={() => setShowPasswordModal(true)}
                                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                >
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Change Password</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Update your account password</p>
                                    </div>
                                    <ChevronRight size={18} className="text-slate-400" />
                                </button>
                                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div>
                                        <p className="text-sm font-medium text-slate-900 dark:text-white">Two-Factor Authentication</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Add an extra layer of security</p>
                                    </div>
                                    <button
                                        onClick={() => setTwoFactor(!twoFactor)}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${twoFactor ? 'bg-blue-900 dark:bg-blue-800' : 'bg-slate-300 dark:bg-slate-700'
                                            }`}
                                    >
                                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${twoFactor ? 'translate-x-6' : 'translate-x-0'
                                            }`} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Account Actions Section */}
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <User size={18} className="text-blue-600 dark:text-blue-400" />
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Account</h2>
                            </div>
                            <div className="space-y-3">
                                <button
                                    onClick={() => setShowLogoutModal(true)}
                                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <LogoutDoorIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
                                        <div className="text-left">
                                            <p className="text-sm font-medium text-red-600 dark:text-red-400">Log Out</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Sign out of your account</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={18} className="text-red-400" />
                                </button>
                                <button
                                    onClick={() => setShowDeleteModal(true)}
                                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <Trash2 size={18} className="text-red-600 dark:text-red-400" />
                                        <div className="text-left">
                                            <p className="text-sm font-medium text-red-600 dark:text-red-400">Delete Account</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">Permanently delete your account</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={18} className="text-red-400" />
                                </button>
                            </div>
                        </div>

                        {/* App Version */}
                        <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800">
                            <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                                D-Drive Rider App v1.0.0
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Change Password</h3>
                            <button onClick={() => setShowPasswordModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            {passwordChanged ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Password Changed!</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Your password has been updated successfully
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Current Password</label>
                                        <input
                                            type="password"
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">New Password</label>
                                        <input
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Confirm New Password</label>
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-900 dark:focus:ring-blue-800"
                                        />
                                    </div>
                                    <div className="flex gap-3 pt-2">
                                        <button
                                            onClick={handleChangePassword}
                                            className="flex-1 px-4 py-2 rounded-lg bg-blue-900 dark:bg-blue-800 hover:bg-blue-950 dark:hover:bg-blue-900 text-white text-sm font-medium transition-colors"
                                        >
                                            Change Password
                                        </button>
                                        <button
                                            onClick={() => setShowPasswordModal(false)}
                                            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Logout Confirmation Modal */}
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
                                        onClick={handleLogout}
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

            {/* Delete Account Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Delete Account</h3>
                        </div>
                        <div className="p-6">
                            <div className="text-center py-4">
                                <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
                                    <AlertCircle size={32} className="text-red-600 dark:text-red-400" />
                                </div>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Are you absolutely sure?</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                                    This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleDeleteAccount}
                                        className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                                    >
                                        Delete Account
                                    </button>
                                    <button
                                        onClick={() => setShowDeleteModal(false)}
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
        </>
    );
}

RiderSettings.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
