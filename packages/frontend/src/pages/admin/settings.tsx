
import React, { useState } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    Save,
    Settings,
    CreditCard,
    Bell,
    Shield,
    Globe,
    Smartphone,
    Mail,
    ToggleLeft,
    ToggleRight,
    Lock,
    IndianRupee,
    Car,
    Navigation,
    Percent,
    X,
    FileText,
    ExternalLink,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import { FaCar } from 'react-icons/fa';

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);
    const [showDocs, setShowDocs] = useState(false);

    // Mock Settings State
    const [settings, setSettings] = useState({
        platformName: 'D-Drive',
        supportEmail: 'admin@ddrive.com',
        maintenanceMode: false,
        baseFare: 40,
        perKmRate: 12,
        platformCommission: 15,
        minWithdrawal: 500,
        notifications: {
            newDriverSignup: true,
            newBooking: true,
            payoutRequest: true,
            marketingEmails: false
        }
    });

    // Password Management State
    const [passwordData, setPasswordData] = useState({
        current: '',
        new: '',
        confirm: ''
    });
    const [passwordStatus, setPasswordStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [statusMessage, setStatusMessage] = useState('');

    const handlePasswordUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordStatus('loading');
        setStatusMessage('');

        // Validation
        if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
            setPasswordStatus('error');
            setStatusMessage('Please fill in all password fields.');
            return;
        }

        if (passwordData.new !== passwordData.confirm) {
            setPasswordStatus('error');
            setStatusMessage('New passwords do not match.');
            return;
        }

        if (passwordData.new.length < 8) {
            setPasswordStatus('error');
            setStatusMessage('Password must be at least 8 characters long.');
            return;
        }

        // Simulate API check for current password (mock: 'admin123')
        setTimeout(() => {
            if (passwordData.current !== 'admin123') {
                setPasswordStatus('error');
                setStatusMessage('Incorrect current password.');
            } else {
                setPasswordStatus('success');
                setStatusMessage('Password updated successfully!');
                setPasswordData({ current: '', new: '', confirm: '' });
                // Reset success message after 3 seconds
                setTimeout(() => {
                    setPasswordStatus('idle');
                    setStatusMessage('');
                }, 3000);
            }
        }, 1500);
    };

    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            alert('Settings saved successfully!');
        }, 1000);
    };

    const DocsModal = () => {
        if (!showDocs) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh] border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100/50 dark:bg-blue-900/30 rounded-lg">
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

                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        <section>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xs">1</span>
                                General Configuration
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 ml-8">
                                The <strong>General</strong> tab allows you to configure basic platform identity settings.
                                Enabling <em>Maintenance Mode</em> will temporarily prevent new user logins and bookings, essentially "pausing" the platform for updates.
                            </p>
                            <div className="ml-8 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30 rounded-lg text-xs text-amber-800 dark:text-amber-400">
                                <strong>Note:</strong> Changes to the Platform Name will be reflected across all user emails and app headers immediately.
                            </div>
                        </section>

                        <section>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xs">2</span>
                                Fares & Pricing Model
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 ml-8">
                                Control your revenue stream here. The <strong>Base Fare</strong> is the minimum cost for any ride.
                                The <strong>Platform Fee</strong> is the percentage deducted from Driver earnings as your commission.
                            </p>
                            <ul className="ml-8 list-disc list-inside text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                <li><strong>Base Fare:</strong> Fixed starting cost (e.g., ₹40).</li>
                                <li><strong>Per Km Rate:</strong> Variable cost added per kilometer distance.</li>
                                <li><strong>Commission:</strong> % retained by the platform from the total ride cost.</li>
                            </ul>
                        </section>

                        <section>
                            <h4 className="font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xs">3</span>
                                Managing Payouts
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed ml-8">
                                Drivers can request payouts once their wallet balance exceeds the <strong>Minimum Withdrawal Amount</strong> set in the Pricing tab.
                                Ensure this limit is sustainable for your transaction fees.
                            </p>
                        </section>
                    </div>

                    <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 flex justify-between items-center">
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
                            className="px-4 py-2 bg-slate-900 dark:bg-slate-950 hover:bg-slate-800 dark:hover:bg-slate-900 text-white text-sm font-medium rounded-lg transition-colors border border-transparent dark:border-slate-800"
                        >
                            Close Guide
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'general':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="relative overflow-hidden bg-gradient-to-br from-blue-50/80 via-white to-white dark:from-blue-900/20 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-blue-100/50 dark:border-slate-800 shadow-sm group">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-3xl group-hover:bg-blue-200/50 dark:group-hover:bg-blue-900/20 transition-all duration-500"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                                <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                General Information
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Basic details and visibility of your platform.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Platform Name</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        <input
                                            type="text"
                                            value={settings.platformName}
                                            onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-blue-100 dark:border-slate-700 bg-blue-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/10 focus:border-blue-500 dark:focus:border-blue-500 text-sm transition-all placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-800"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Support Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        <input
                                            type="email"
                                            value={settings.supportEmail}
                                            onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-blue-100 dark:border-slate-700 bg-blue-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/10 focus:border-blue-500 dark:focus:border-blue-500 text-sm transition-all placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-800"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-white to-white dark:from-slate-800 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-slate-200/60 dark:border-slate-800 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Settings className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                                System Status
                            </h3>
                            <div className="flex items-center justify-between p-4 bg-slate-100/50 dark:bg-slate-800/50 rounded-xl border border-slate-200/60 dark:border-slate-700">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Maintenance Mode</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Temporarily disable the app for all users.</p>
                                </div>
                                <button
                                    onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.maintenanceMode ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.maintenanceMode ? 'translate-x-6' : 'translate-x-1'}`}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                );

            case 'pricing':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50/80 via-white to-white dark:from-emerald-900/20 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-emerald-100/50 dark:border-slate-800 shadow-sm group">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-emerald-100/50 dark:bg-emerald-900/10 rounded-full blur-3xl group-hover:bg-emerald-200/50 dark:group-hover:bg-emerald-900/20 transition-all duration-500"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                                <IndianRupee className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                Fare Configuration
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Set the pricing model for rides.</p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Base Fare (₹)</label>
                                    <div className="relative">
                                        <FaCar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        <input
                                            type="number"
                                            value={settings.baseFare}
                                            onChange={(e) => setSettings({ ...settings, baseFare: Number(e.target.value) })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-emerald-100 dark:border-slate-700 bg-emerald-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:focus:ring-emerald-500/10 focus:border-emerald-500 dark:focus:border-emerald-500 text-sm transition-all focus:bg-white dark:focus:bg-slate-800"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Starting price for every ride.</p>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Per Km Rate (₹)</label>
                                    <div className="relative">
                                        <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        <input
                                            type="number"
                                            value={settings.perKmRate}
                                            onChange={(e) => setSettings({ ...settings, perKmRate: Number(e.target.value) })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-emerald-100 dark:border-slate-700 bg-emerald-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:focus:ring-emerald-500/10 focus:border-emerald-500 dark:focus:border-emerald-500 text-sm transition-all focus:bg-white dark:focus:bg-slate-800"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Platform Fee (%)</label>
                                    <div className="relative">
                                        <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                                        <input
                                            type="number"
                                            value={settings.platformCommission}
                                            onChange={(e) => setSettings({ ...settings, platformCommission: Number(e.target.value) })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-emerald-100 dark:border-slate-700 bg-emerald-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:focus:ring-emerald-500/10 focus:border-emerald-500 dark:focus:border-emerald-500 text-sm transition-all focus:bg-white dark:focus:bg-slate-800"
                                            max="100"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400 dark:text-slate-500">Commission taken from driver.</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative overflow-hidden bg-gradient-to-br from-purple-50/80 via-white to-white dark:from-purple-900/20 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-purple-100/50 dark:border-slate-800 shadow-sm group">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-purple-100/50 dark:bg-purple-900/10 rounded-full blur-3xl group-hover:bg-purple-200/50 dark:group-hover:bg-purple-900/20 transition-all duration-500"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                Payout Rules
                            </h3>
                            <div className="space-y-4">
                                <div className="space-y-2 max-w-xs">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Min. Withdrawal Amount (₹)</label>
                                    <input
                                        type="number"
                                        value={settings.minWithdrawal}
                                        onChange={(e) => setSettings({ ...settings, minWithdrawal: Number(e.target.value) })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-purple-100 dark:border-slate-700 bg-purple-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 dark:focus:ring-purple-500/10 focus:border-purple-500 dark:focus:border-purple-500 text-sm focus:bg-white dark:focus:bg-slate-800 transition-colors"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'notifications':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="relative overflow-hidden bg-gradient-to-br from-amber-50/80 via-white to-white dark:from-amber-900/20 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-amber-100/50 dark:border-slate-800 shadow-sm group">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-amber-100/50 dark:bg-amber-900/10 rounded-full blur-3xl group-hover:bg-amber-200/50 dark:group-hover:bg-amber-900/20 transition-all duration-500"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                                <Bell className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                                Notification Preferences
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Manage what alerts you receive as an admin.</p>

                            <div className="space-y-4">
                                {[
                                    { key: 'newDriverSignup', label: 'New Driver Signups', desc: 'Get notified when a new driver registers.' },
                                    { key: 'newBooking', label: 'New Bookings', desc: 'Receive alerts for every new ride booking.' },
                                    { key: 'payoutRequest', label: 'Payout Requests', desc: 'Alerts when a driver requests a withdrawal.' },
                                    { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Receive news and updates from D-Drive.' }
                                ].map((item) => (
                                    <div key={item.key} className="flex items-center justify-between p-4 bg-amber-50/30 dark:bg-slate-800/50 rounded-xl border border-amber-100/50 dark:border-slate-700 hover:bg-amber-100/40 dark:hover:bg-slate-800 transition-colors">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                                        </div>
                                        <button
                                            onClick={() => setSettings({
                                                ...settings,
                                                notifications: {
                                                    // @ts-ignore
                                                    ...settings.notifications, [item.key]: !settings.notifications[item.key]
                                                }
                                            })}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                                // @ts-ignore
                                                settings.notifications[item.key] ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                                        >
                                            <span
                                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                    // @ts-ignore
                                                    settings.notifications[item.key] ? 'translate-x-6' : 'translate-x-1'}`}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case 'security':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="relative overflow-hidden bg-gradient-to-br from-red-50/80 via-white to-white dark:from-red-900/20 dark:via-slate-900 dark:to-slate-900 p-6 rounded-xl border border-red-100/50 dark:border-slate-800 shadow-sm group">
                            <div className="absolute -right-6 -top-6 w-32 h-32 bg-red-100/50 dark:bg-red-900/10 rounded-full blur-3xl group-hover:bg-red-200/50 dark:group-hover:bg-red-900/20 transition-all duration-500"></div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                                <Lock className="w-5 h-5 text-red-600 dark:text-red-400" />
                                Security Settings
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Update your password to keep the account safe.</p>

                            {passwordStatus === 'success' && (
                                <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl flex items-center gap-3 text-emerald-600 dark:text-emerald-400 animate-in slide-in-from-top-2">
                                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                                    <span className="text-sm font-medium">{statusMessage}</span>
                                </div>
                            )}

                            {passwordStatus === 'error' && (
                                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-xl flex items-center gap-3 text-red-600 dark:text-red-400 animate-in slide-in-from-top-2">
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    <span className="text-sm font-medium">{statusMessage}</span>
                                </div>
                            )}

                            <form onSubmit={handlePasswordUpdate} className="max-w-md space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Current Password</label>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                alert("A password reset link has been sent to your registered email.");
                                            }}
                                            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition-colors"
                                        >
                                            Forgot Password?
                                        </button>
                                    </div>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={passwordData.current}
                                        onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-red-100 dark:border-slate-700 bg-red-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:focus:ring-red-500/10 focus:border-red-500 dark:focus:border-red-500 text-sm placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:bg-white dark:focus:bg-slate-800"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">New Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={passwordData.new}
                                        onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-red-100 dark:border-slate-700 bg-red-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:focus:ring-red-500/10 focus:border-red-500 dark:focus:border-red-500 text-sm placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:bg-white dark:focus:bg-slate-800"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Confirm New Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={passwordData.confirm}
                                        onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                                        className={`w-full px-4 py-2.5 rounded-lg border bg-red-50/30 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 text-sm placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:bg-white dark:focus:bg-slate-800 ${passwordData.confirm && passwordData.new !== passwordData.confirm
                                            ? 'border-red-300 dark:border-red-700 focus:ring-red-500/20 focus:border-red-500'
                                            : 'border-red-100 dark:border-slate-700 focus:ring-red-500/20 dark:focus:ring-red-500/10 focus:border-red-500 dark:focus:border-red-500'
                                            }`}
                                    />
                                    {passwordData.confirm && passwordData.new !== passwordData.confirm && (
                                        <p className="text-xs text-red-500 font-medium animate-in slide-in-from-top-1">Passwords do not match</p>
                                    )}
                                </div>
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={passwordStatus === 'loading'}
                                        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 px-6 py-2.5 rounded-lg text-sm font-medium transition-all shadow-sm hover:shadow active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                                    >
                                        {passwordStatus === 'loading' ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-slate-300 border-t-red-500 rounded-full animate-spin" />
                                                Updating...
                                            </>
                                        ) : (
                                            'Update Password'
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    const tabs = [
        { id: 'general', label: 'General', icon: Globe },
        { id: 'pricing', label: 'Fares & Pricing', icon: IndianRupee },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    return (
        <AdminLayout>
            <DocsModal />
            <div className="space-y-6 max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Settings</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure platform parameters and admin preferences.</p>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="bg-slate-900 dark:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-700 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Save className="w-4 h-4" />
                        )}
                        Save Changes
                    </button>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar Tabs */}
                    <div className="w-full md:w-64 shrink-0">
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                        ? 'bg-slate-900 dark:bg-slate-800 text-white shadow-md'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                                        }`}
                                >
                                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`} />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Quick Status */}
                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-5 mt-4 text-white shadow-lg">
                            <h4 className="font-bold text-sm mb-1">Need Help?</h4>
                            <p className="text-xs text-blue-100 mb-3 leading-relaxed">Check our documentation or contact support for assistance with configuration.</p>
                            <button
                                onClick={() => setShowDocs(true)}
                                className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-lg transition-colors border border-white/20"
                            >
                                View Docs
                            </button>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1">
                        {renderTabContent()}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
