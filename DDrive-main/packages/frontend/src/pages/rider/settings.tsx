import React, { useState, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    User, Bell, Shield, MapPin, Phone, Settings as SettingsIcon,
    Globe, Moon, Sun, Monitor, Volume2, Vibrate, Save, X, Plus,
    Trash2, ChevronRight, Lock, Eye, EyeOff, LogOut, AlertTriangle
} from 'lucide-react';
import { api } from '../../services/api';

interface UserSettings {
    userId: string;
    profile: {
        name: string;
        email: string;
        phone: string;
        dateOfBirth: string;
        gender: string;
        profilePhoto?: string;
    };
    preferences: {
        language: string;
        theme: string;
        notifications: {
            pushNotifications: boolean;
            emailNotifications: boolean;
            smsNotifications: boolean;
            tripUpdates: boolean;
            promotions: boolean;
            newsAndUpdates: boolean;
        };
        privacy: {
            shareLocation: boolean;
            shareRideHistory: boolean;
            showOnlineStatus: boolean;
        };
        accessibility: {
            textSize: string;
            highContrast: boolean;
            screenReader: boolean;
        };
    };
    security: {
        twoFactorAuth: boolean;
        biometricAuth: boolean;
        loginAlerts: boolean;
        lastPasswordChange: string;
    };
    savedAddresses: Array<{
        id: string;
        type: string;
        label: string;
        address: string;
        latitude: number;
        longitude: number;
        isDefault: boolean;
    }>;
    emergencyContacts: Array<{
        id: string;
        name: string;
        relationship: string;
        phone: string;
    }>;
    appSettings: {
        autoPlayVideos: boolean;
        dataSaver: boolean;
        offlineMaps: boolean;
        soundEffects: boolean;
        hapticFeedback: boolean;
    };
    accountInfo: {
        accountCreated: string;
        lastLogin: string;
        totalRides: number;
        membershipTier: string;
        verificationStatus: string;
    };
}

type SettingsTab = 'profile' | 'notifications' | 'privacy' | 'security' | 'addresses' | 'emergency' | 'app' | 'account';

export default function SettingsPage() {
    const [settings, setSettings] = useState<UserSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showAddAddressModal, setShowAddAddressModal] = useState(false);
    const [showAddContactModal, setShowAddContactModal] = useState(false);
    const [saving, setSaving] = useState(false);

    // Form states
    const [profileForm, setProfileForm] = useState({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: ''
    });

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [addressForm, setAddressForm] = useState({
        type: 'Home',
        label: '',
        address: '',
        latitude: 0,
        longitude: 0,
        isDefault: false
    });

    const [contactForm, setContactForm] = useState({
        name: '',
        relationship: '',
        phone: ''
    });

    useEffect(() => {
        fetchSettings();
    }, []);

    useEffect(() => {
        if (settings) {
            setProfileForm({
                name: settings.profile.name,
                email: settings.profile.email,
                phone: settings.profile.phone,
                dateOfBirth: settings.profile.dateOfBirth,
                gender: settings.profile.gender
            });
        }
    }, [settings]);

    const fetchSettings = async () => {
        try {
            setLoading(true);
            const data = await api.get('/settings/user/1');
            setSettings(data);
        } catch (error) {
            console.error('Failed to fetch settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateProfile = async () => {
        try {
            setSaving(true);
            await api.put('/settings/profile', profileForm);
            alert('Profile updated successfully!');
            fetchSettings();
        } catch (error) {
            console.error('Failed to update profile:', error);
            alert('Failed to update profile');
        } finally {
            setSaving(false);
        }
    };

    const handleToggleNotification = async (key: string, value: boolean) => {
        try {
            await api.put('/settings/notifications', { [key]: value });
            fetchSettings();
        } catch (error) {
            console.error('Failed to update notification:', error);
        }
    };

    const handleTogglePrivacy = async (key: string, value: boolean) => {
        try {
            await api.put('/settings/privacy', { [key]: value });
            fetchSettings();
        } catch (error) {
            console.error('Failed to update privacy:', error);
        }
    };

    const handleToggleSecurity = async (key: string, value: boolean) => {
        try {
            await api.put('/settings/security', { [key]: value });
            fetchSettings();
        } catch (error) {
            console.error('Failed to update security:', error);
        }
    };

    const handleToggleAppSetting = async (key: string, value: boolean) => {
        try {
            await api.put('/settings/app-settings', { [key]: value });
            fetchSettings();
        } catch (error) {
            console.error('Failed to update app setting:', error);
        }
    };

    const handleChangePassword = async () => {
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        try {
            setSaving(true);
            await api.post('/settings/change-password', {
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword
            });
            alert('Password changed successfully!');
            setShowPasswordModal(false);
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            console.error('Failed to change password:', error);
            alert('Failed to change password');
        } finally {
            setSaving(false);
        }
    };

    const handleAddAddress = async () => {
        try {
            setSaving(true);
            await api.post('/settings/addresses', addressForm);
            alert('Address added successfully!');
            setShowAddAddressModal(false);
            setAddressForm({ type: 'Home', label: '', address: '', latitude: 0, longitude: 0, isDefault: false });
            fetchSettings();
        } catch (error) {
            console.error('Failed to add address:', error);
            alert('Failed to add address');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteAddress = async (addressId: string) => {
        if (!confirm('Are you sure you want to delete this address?')) return;

        try {
            await api.delete(`/settings/addresses/${addressId}`);
            fetchSettings();
        } catch (error) {
            console.error('Failed to delete address:', error);
            alert('Failed to delete address');
        }
    };

    const handleAddContact = async () => {
        try {
            setSaving(true);
            await api.post('/settings/emergency-contacts', contactForm);
            alert('Emergency contact added successfully!');
            setShowAddContactModal(false);
            setContactForm({ name: '', relationship: '', phone: '' });
            fetchSettings();
        } catch (error) {
            console.error('Failed to add contact:', error);
            alert('Failed to add contact');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteContact = async (contactId: string) => {
        if (!confirm('Are you sure you want to delete this emergency contact?')) return;

        try {
            await api.delete(`/settings/emergency-contacts/${contactId}`);
            fetchSettings();
        } catch (error) {
            console.error('Failed to delete contact:', error);
            alert('Failed to delete contact');
        }
    };

    const handleDeleteAccount = async () => {
        const confirmation = prompt('Type "DELETE" to confirm account deletion:');
        if (confirmation !== 'DELETE') return;

        try {
            await api.delete('/settings/account');
            alert('Account deletion initiated. You will be logged out.');
            // Redirect to login
        } catch (error) {
            console.error('Failed to delete account:', error);
            alert('Failed to delete account');
        }
    };

    const tabs = [
        { id: 'profile' as SettingsTab, label: 'Profile', icon: User },
        { id: 'notifications' as SettingsTab, label: 'Notifications', icon: Bell },
        { id: 'privacy' as SettingsTab, label: 'Privacy', icon: Eye },
        { id: 'security' as SettingsTab, label: 'Security', icon: Shield },
        { id: 'addresses' as SettingsTab, label: 'Saved Addresses', icon: MapPin },
        { id: 'emergency' as SettingsTab, label: 'Emergency', icon: Phone },
        { id: 'app' as SettingsTab, label: 'App Settings', icon: SettingsIcon },
        { id: 'account' as SettingsTab, label: 'Account', icon: User }
    ];

    if (loading) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <div className="text-center">
                        <div className="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-[#1A3A86] rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Loading settings...</p>
                    </div>
                </div>
            </RiderLayout>
        );
    }

    if (!settings) {
        return (
            <RiderLayout>
                <div className="flex items-center justify-center min-h-screen bg-white dark:bg-slate-950">
                    <p className="text-slate-500 dark:text-slate-400">Failed to load settings</p>
                </div>
            </RiderLayout>
        );
    }

    return (
        <RiderLayout>
            <div className="min-h-screen bg-white dark:bg-slate-950">
                {/* Header */}
                <div className="bg-[#1A3A86] dark:bg-slate-900 text-white px-6 py-8 border-b-4 border-[#152e6b] dark:border-slate-800">
                    <div className="max-w-6xl mx-auto">
                        <h1 className="text-3xl font-bold mb-1">Settings</h1>
                        <p className="text-blue-100 dark:text-slate-400 text-sm">Manage your account and preferences</p>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-6 py-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Sidebar Tabs */}
                        <div className="lg:col-span-1">
                            <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-2">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-none transition-all text-left ${activeTab === tab.id
                                                    ? 'bg-[#1A3A86] text-white'
                                                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                }`}
                                        >
                                            <Icon size={18} />
                                            <span className="text-sm font-medium">{tab.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="lg:col-span-3">
                            {/* Profile Tab */}
                            {activeTab === 'profile' && (
                                <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Profile Information</h2>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                value={profileForm.name}
                                                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                value={profileForm.email}
                                                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                Phone
                                            </label>
                                            <input
                                                type="tel"
                                                value={profileForm.phone}
                                                onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                                className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                    Date of Birth
                                                </label>
                                                <input
                                                    type="date"
                                                    value={profileForm.dateOfBirth}
                                                    onChange={(e) => setProfileForm({ ...profileForm, dateOfBirth: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                    Gender
                                                </label>
                                                <select
                                                    value={profileForm.gender}
                                                    onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                                                    className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                                >
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                    <option value="Prefer not to say">Prefer not to say</option>
                                                </select>
                                            </div>
                                        </div>

                                        <button
                                            onClick={handleUpdateProfile}
                                            disabled={saving}
                                            className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none transition-colors disabled:opacity-50 flex items-center gap-2"
                                        >
                                            <Save size={16} />
                                            {saving ? 'Saving...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Notifications Tab */}
                            {activeTab === 'notifications' && (
                                <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Notification Preferences</h2>

                                    <div className="space-y-4">
                                        {Object.entries(settings.preferences.notifications).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800 last:border-0">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                                                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => handleToggleNotification(key, !value)}
                                                    className={`w-12 h-6 rounded-none transition-colors relative ${value ? 'bg-[#1A3A86]' : 'bg-slate-300 dark:bg-slate-700'
                                                        }`}
                                                >
                                                    <span
                                                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-none transition-transform ${value ? 'right-0.5' : 'left-0.5'
                                                            }`}
                                                    />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Privacy Tab */}
                            {activeTab === 'privacy' && (
                                <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Privacy Settings</h2>

                                    <div className="space-y-4">
                                        {Object.entries(settings.preferences.privacy).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800 last:border-0">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                                                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => handleTogglePrivacy(key, !value)}
                                                    className={`w-12 h-6 rounded-none transition-colors relative ${value ? 'bg-[#1A3A86]' : 'bg-slate-300 dark:bg-slate-700'
                                                        }`}
                                                >
                                                    <span
                                                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-none transition-transform ${value ? 'right-0.5' : 'left-0.5'
                                                            }`}
                                                    />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Security Tab */}
                            {activeTab === 'security' && (
                                <div className="space-y-6">
                                    <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Security Settings</h2>

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">Two-Factor Authentication</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Add an extra layer of security</p>
                                                </div>
                                                <button
                                                    onClick={() => handleToggleSecurity('twoFactorAuth', !settings.security.twoFactorAuth)}
                                                    className={`w-12 h-6 rounded-none transition-colors relative ${settings.security.twoFactorAuth ? 'bg-[#1A3A86]' : 'bg-slate-300 dark:bg-slate-700'
                                                        }`}
                                                >
                                                    <span
                                                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-none transition-transform ${settings.security.twoFactorAuth ? 'right-0.5' : 'left-0.5'
                                                            }`}
                                                    />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">Biometric Authentication</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Use fingerprint or face ID</p>
                                                </div>
                                                <button
                                                    onClick={() => handleToggleSecurity('biometricAuth', !settings.security.biometricAuth)}
                                                    className={`w-12 h-6 rounded-none transition-colors relative ${settings.security.biometricAuth ? 'bg-[#1A3A86]' : 'bg-slate-300 dark:bg-slate-700'
                                                        }`}
                                                >
                                                    <span
                                                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-none transition-transform ${settings.security.biometricAuth ? 'right-0.5' : 'left-0.5'
                                                            }`}
                                                    />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between py-3">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">Login Alerts</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">Get notified of new logins</p>
                                                </div>
                                                <button
                                                    onClick={() => handleToggleSecurity('loginAlerts', !settings.security.loginAlerts)}
                                                    className={`w-12 h-6 rounded-none transition-colors relative ${settings.security.loginAlerts ? 'bg-[#1A3A86]' : 'bg-slate-300 dark:bg-slate-700'
                                                        }`}
                                                >
                                                    <span
                                                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-none transition-transform ${settings.security.loginAlerts ? 'right-0.5' : 'left-0.5'
                                                            }`}
                                                    />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Change Password</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                            Last changed: {new Date(settings.security.lastPasswordChange).toLocaleDateString()}
                                        </p>
                                        <button
                                            onClick={() => setShowPasswordModal(true)}
                                            className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none transition-colors flex items-center gap-2"
                                        >
                                            <Lock size={16} />
                                            Change Password
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Saved Addresses Tab */}
                            {activeTab === 'addresses' && (
                                <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Saved Addresses</h2>
                                        <button
                                            onClick={() => setShowAddAddressModal(true)}
                                            className="px-4 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none transition-colors flex items-center gap-2 text-sm"
                                        >
                                            <Plus size={16} />
                                            Add Address
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {settings.savedAddresses.map((address) => (
                                            <div
                                                key={address.id}
                                                className="border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 transition-all"
                                            >
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex items-start gap-3 flex-1">
                                                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0">
                                                            <MapPin size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <p className="font-bold text-slate-900 dark:text-white text-sm">{address.label}</p>
                                                                {address.isDefault && (
                                                                    <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900/40 rounded-none text-xs font-medium">
                                                                        Default
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-xs text-slate-600 dark:text-slate-400">{address.address}</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => handleDeleteAddress(address.id)}
                                                        className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-none transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Emergency Contacts Tab */}
                            {activeTab === 'emergency' && (
                                <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Emergency Contacts</h2>
                                        <button
                                            onClick={() => setShowAddContactModal(true)}
                                            className="px-4 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none transition-colors flex items-center gap-2 text-sm"
                                        >
                                            <Plus size={16} />
                                            Add Contact
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {settings.emergencyContacts.map((contact) => (
                                            <div
                                                key={contact.id}
                                                className="border-2 border-slate-200 dark:border-slate-800 hover:border-[#1A3A86] dark:hover:border-blue-600 rounded-none p-4 transition-all"
                                            >
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex items-start gap-3 flex-1">
                                                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 flex items-center justify-center rounded-none shrink-0">
                                                            <Phone size={20} className="text-[#1A3A86] dark:text-blue-400" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="font-bold text-slate-900 dark:text-white text-sm mb-1">{contact.name}</p>
                                                            <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{contact.relationship}</p>
                                                            <p className="text-xs text-slate-500 dark:text-slate-400">{contact.phone}</p>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => handleDeleteContact(contact.id)}
                                                        className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-none transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* App Settings Tab */}
                            {activeTab === 'app' && (
                                <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">App Settings</h2>

                                    <div className="space-y-4">
                                        {Object.entries(settings.appSettings).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800 last:border-0">
                                                <div>
                                                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                                                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => handleToggleAppSetting(key, !value)}
                                                    className={`w-12 h-6 rounded-none transition-colors relative ${value ? 'bg-[#1A3A86]' : 'bg-slate-300 dark:bg-slate-700'
                                                        }`}
                                                >
                                                    <span
                                                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-none transition-transform ${value ? 'right-0.5' : 'left-0.5'
                                                            }`}
                                                    />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Account Tab */}
                            {activeTab === 'account' && (
                                <div className="space-y-6">
                                    <div className="bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-none p-6">
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Account Information</h2>

                                        <div className="space-y-4">
                                            <div className="flex justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800">
                                                <span className="text-sm text-slate-600 dark:text-slate-400">Account Created</span>
                                                <span className="text-sm font-medium text-slate-900 dark:text-white">
                                                    {new Date(settings.accountInfo.accountCreated).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800">
                                                <span className="text-sm text-slate-600 dark:text-slate-400">Last Login</span>
                                                <span className="text-sm font-medium text-slate-900 dark:text-white">
                                                    {new Date(settings.accountInfo.lastLogin).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div className="flex justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800">
                                                <span className="text-sm text-slate-600 dark:text-slate-400">Total Rides</span>
                                                <span className="text-sm font-medium text-slate-900 dark:text-white">
                                                    {settings.accountInfo.totalRides}
                                                </span>
                                            </div>
                                            <div className="flex justify-between py-3 border-b-2 border-slate-100 dark:border-slate-800">
                                                <span className="text-sm text-slate-600 dark:text-slate-400">Membership Tier</span>
                                                <span className="text-sm font-medium text-slate-900 dark:text-white">
                                                    {settings.accountInfo.membershipTier}
                                                </span>
                                            </div>
                                            <div className="flex justify-between py-3">
                                                <span className="text-sm text-slate-600 dark:text-slate-400">Verification Status</span>
                                                <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-900/40 rounded-none text-xs font-medium">
                                                    {settings.accountInfo.verificationStatus}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-900/40 rounded-none p-6">
                                        <h3 className="text-lg font-bold text-red-900 dark:text-red-300 mb-2 flex items-center gap-2">
                                            <AlertTriangle size={20} />
                                            Danger Zone
                                        </h3>
                                        <p className="text-sm text-red-800 dark:text-red-400 mb-4">
                                            Once you delete your account, there is no going back. Please be certain.
                                        </p>
                                        <button
                                            onClick={handleDeleteAccount}
                                            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-none transition-colors flex items-center gap-2"
                                        >
                                            <Trash2 size={16} />
                                            Delete Account
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Change Password Modal */}
                {showPasswordModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Change Password</h2>
                                <button
                                    onClick={() => setShowPasswordModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Current Password
                                    </label>
                                    <input
                                        type="password"
                                        value={passwordForm.currentPassword}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        New Password
                                    </label>
                                    <input
                                        type="password"
                                        value={passwordForm.newPassword}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Confirm New Password
                                    </label>
                                    <input
                                        type="password"
                                        value={passwordForm.confirmPassword}
                                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowPasswordModal(false)}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleChangePassword}
                                    disabled={saving}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none disabled:opacity-50 transition-colors"
                                >
                                    {saving ? 'Changing...' : 'Change Password'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Add Address Modal */}
                {showAddAddressModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Saved Address</h2>
                                <button
                                    onClick={() => setShowAddAddressModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Type
                                    </label>
                                    <select
                                        value={addressForm.type}
                                        onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value })}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    >
                                        <option value="Home">Home</option>
                                        <option value="Work">Work</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Label
                                    </label>
                                    <input
                                        type="text"
                                        value={addressForm.label}
                                        onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                                        placeholder="e.g., Home, Office, Gym"
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Address
                                    </label>
                                    <textarea
                                        value={addressForm.address}
                                        onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })}
                                        placeholder="Enter full address"
                                        rows={3}
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors resize-none"
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isDefault"
                                        checked={addressForm.isDefault}
                                        onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                                        className="w-4 h-4 rounded-none border-2 border-slate-300 dark:border-slate-700"
                                    />
                                    <label htmlFor="isDefault" className="text-sm text-slate-700 dark:text-slate-300">
                                        Set as default address
                                    </label>
                                </div>
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowAddAddressModal(false)}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddAddress}
                                    disabled={saving}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none disabled:opacity-50 transition-colors"
                                >
                                    {saving ? 'Adding...' : 'Add Address'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Add Emergency Contact Modal */}
                {showAddContactModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-none border-2 border-slate-300 dark:border-slate-700 shadow-2xl">
                            <div className="p-6 border-b-2 border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add Emergency Contact</h2>
                                <button
                                    onClick={() => setShowAddContactModal(false)}
                                    className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 rounded-none transition-colors"
                                >
                                    <X size={20} className="text-slate-500 dark:text-slate-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        value={contactForm.name}
                                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                        placeholder="Contact name"
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Relationship
                                    </label>
                                    <input
                                        type="text"
                                        value={contactForm.relationship}
                                        onChange={(e) => setContactForm({ ...contactForm, relationship: e.target.value })}
                                        placeholder="e.g., Spouse, Parent, Friend"
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        value={contactForm.phone}
                                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                                        placeholder="+91 98765 43210"
                                        className="w-full px-3 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-none text-sm outline-none focus:border-[#1A3A86] dark:focus:border-blue-600 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="p-6 border-t-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end gap-3">
                                <button
                                    onClick={() => setShowAddContactModal(false)}
                                    className="px-6 py-2 bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddContact}
                                    disabled={saving}
                                    className="px-6 py-2 bg-[#1A3A86] hover:bg-[#152e6b] text-white font-medium rounded-none disabled:opacity-50 transition-colors"
                                >
                                    {saving ? 'Adding...' : 'Add Contact'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </RiderLayout>
    );
}
