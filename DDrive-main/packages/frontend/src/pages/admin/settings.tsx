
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
    ExternalLink
} from 'lucide-react';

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
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100/50 rounded-lg">
                                <FileText className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg">Platform Documentation</h3>
                                <p className="text-xs text-slate-500">Quick reference guide for administrators.</p>
                            </div>
                        </div>
                        <button onClick={() => setShowDocs(false)} className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        <section>
                            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs">1</span>
                                General Configuration
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed mb-3 ml-8">
                                The <strong>General</strong> tab allows you to configure basic platform identity settings.
                                Enabling <em>Maintenance Mode</em> will temporarily prevent new user logins and bookings, essentially "pausing" the platform for updates.
                            </p>
                            <div className="ml-8 p-3 bg-amber-50 border border-amber-100 rounded-lg text-xs text-amber-800">
                                <strong>Note:</strong> Changes to the Platform Name will be reflected across all user emails and app headers immediately.
                            </div>
                        </section>

                        <section>
                            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs">2</span>
                                Fares & Pricing Model
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed mb-3 ml-8">
                                Control your revenue stream here. The <strong>Base Fare</strong> is the minimum cost for any ride.
                                The <strong>Platform Fee</strong> is the percentage deducted from Driver earnings as your commission.
                            </p>
                            <ul className="ml-8 list-disc list-inside text-sm text-slate-600 space-y-1">
                                <li><strong>Base Fare:</strong> Fixed starting cost (e.g., ₹40).</li>
                                <li><strong>Per Km Rate:</strong> Variable cost added per kilometer distance.</li>
                                <li><strong>Commission:</strong> % retained by the platform from the total ride cost.</li>
                            </ul>
                        </section>

                        <section>
                            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs">3</span>
                                Managing Payouts
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed ml-8">
                                Drivers can request payouts once their wallet balance exceeds the <strong>Minimum Withdrawal Amount</strong> set in the Pricing tab.
                                Ensure this limit is sustainable for your transaction fees.
                            </p>
                        </section>
                    </div>

                    <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                        <a
                            href="https://example.com/help"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1"
                        >
                            Visit Full Help Center <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                            onClick={() => setShowDocs(false)}
                            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors"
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
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                                <Globe className="w-5 h-5 text-blue-600" />
                                General Information
                            </h3>
                            <p className="text-slate-500 text-sm mb-6">Basic details and visibility of your platform.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Platform Name</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="text"
                                            value={settings.platformName}
                                            onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Support Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="email"
                                            value={settings.supportEmail}
                                            onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Settings className="w-5 h-5 text-slate-600" />
                                System Status
                            </h3>
                            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Maintenance Mode</p>
                                    <p className="text-xs text-slate-500 mt-1">Temporarily disable the app for all users.</p>
                                </div>
                                <button
                                    onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.maintenanceMode ? 'bg-blue-600' : 'bg-slate-300'}`}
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
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                                <IndianRupee className="w-5 h-5 text-emerald-600" />
                                Fare Configuration
                            </h3>
                            <p className="text-slate-500 text-sm mb-6">Set the pricing model for rides.</p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Base Fare (₹)</label>
                                    <div className="relative">
                                        <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="number"
                                            value={settings.baseFare}
                                            onChange={(e) => setSettings({ ...settings, baseFare: Number(e.target.value) })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400">Starting price for every ride.</p>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Per Km Rate (₹)</label>
                                    <div className="relative">
                                        <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="number"
                                            value={settings.perKmRate}
                                            onChange={(e) => setSettings({ ...settings, perKmRate: Number(e.target.value) })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Platform Fee (%)</label>
                                    <div className="relative">
                                        <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="number"
                                            value={settings.platformCommission}
                                            onChange={(e) => setSettings({ ...settings, platformCommission: Number(e.target.value) })}
                                            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                                            max="100"
                                        />
                                    </div>
                                    <p className="text-[10px] text-slate-400">Commission taken from driver.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-purple-600" />
                                Payout Rules
                            </h3>
                            <div className="space-y-4">
                                <div className="space-y-2 max-w-xs">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Min. Withdrawal Amount (₹)</label>
                                    <input
                                        type="number"
                                        value={settings.minWithdrawal}
                                        onChange={(e) => setSettings({ ...settings, minWithdrawal: Number(e.target.value) })}
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'notifications':
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                                <Bell className="w-5 h-5 text-amber-500" />
                                Notification Preferences
                            </h3>
                            <p className="text-slate-500 text-sm mb-6">Manage what alerts you receive as an admin.</p>

                            <div className="space-y-4">
                                {[
                                    { key: 'newDriverSignup', label: 'New Driver Signups', desc: 'Get notified when a new driver registers.' },
                                    { key: 'newBooking', label: 'New Bookings', desc: 'Receive alerts for every new ride booking.' },
                                    { key: 'payoutRequest', label: 'Payout Requests', desc: 'Alerts when a driver requests a withdrawal.' },
                                    { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Receive news and updates from D-Drive.' }
                                ].map((item) => (
                                    <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100/80 transition-colors">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                                            <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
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
                                                settings.notifications[item.key] ? 'bg-amber-500' : 'bg-slate-300'}`}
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
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                                <Lock className="w-5 h-5 text-red-600" />
                                Security Settings
                            </h3>
                            <p className="text-slate-500 text-sm mb-6">Update your password to keep the account safe.</p>

                            <div className="max-w-md space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Current Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">New Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Confirm New Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 text-sm"
                                    />
                                </div>
                                <div className="pt-2">
                                    <button className="bg-white border border-slate-200 text-slate-700 hover:text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                        Update Password
                                    </button>
                                </div>
                            </div>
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
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
                        <p className="text-slate-500 text-sm mt-1">Configure platform parameters and admin preferences.</p>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={loading}
                        className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-slate-800 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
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
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                        ? 'bg-slate-900 text-white shadow-md'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`} />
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
