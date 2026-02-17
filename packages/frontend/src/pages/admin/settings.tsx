import React, { useState } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    Save,
    RotateCcw,
    Globe,
    CreditCard,
    Bell,
    Shield,
    FileText,
    Smartphone,
    Mail,
    Lock,
    Eye,
    EyeOff,
    CheckCircle2,
    AlertTriangle,
    ToggleLeft,
    ToggleRight,
    Upload,
    Clock,
    IndianRupee,
    Zap,
    AlertCircle,
    Server,
    Key
} from 'lucide-react';

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);
    const [showSaveSuccess, setShowSaveSuccess] = useState(false);

    // --- Enhanced Mock State ---
    const [settings, setSettings] = useState({
        // General
        platformName: 'D-Drive',
        supportEmail: 'admin@ddrive.com',
        timezone: 'Asia/Kolkata (GMT+05:30)',
        currency: 'INR (₹)',
        logoPreview: null,
        maintenanceMode: false,

        // Fares & Pricing
        baseFare: 40,
        perKmRate: 12,
        platformCommission: 15,
        surgeMultiplier: 1.5,
        cancellationFee: 30,
        waitingChargePerMin: 2,

        // Notifications
        emailAlerts: true,
        smsAlerts: true,
        pushNotifications: true,
        escalationAlerts: true,
        marketingEmails: false,

        // Security
        requireTwoFactor: false,
        passwordExpiryDays: 90,
        sessionTimeoutChalleng: true,

        // Documents
        autoVerifyDocuments: false,
        requirePoliceVerification: true,
        documentExpiryAlertDays: 30
    });

    // --- Actions ---
    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setShowSaveSuccess(true);
            setTimeout(() => setShowSaveSuccess(false), 3000);
        }, 1200);
    };

    const handleReset = () => {
        if (confirm('Are you sure you want to reset all settings to default values? This cannot be undone.')) {
            // Mock reset
            alert('Settings reset to defaults.');
        }
    };

    // --- Render Helpers ---
    const SectionHeader = ({ title, description, icon: Icon, colorClass }: any) => (
        <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <div className={`p-2 rounded-lg ${colorClass.bg}`}>
                    <Icon className={`w-5 h-5 ${colorClass.text}`} />
                </div>
                {title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 ml-11 max-w-2xl">{description}</p>
        </div>
    );

    const ToggleCard = ({ title, description, checked, onChange, type = 'normal' }: any) => (
        <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="max-w-[70%]">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    {title}
                    {type === 'critical' && <span className="px-1.5 py-0.5 bg-red-100 text-red-700 text-[10px] rounded">Critical</span>}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{description}</p>
            </div>
            <button
                onClick={onChange}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? (type === 'critical' ? 'bg-red-600' : 'bg-green-600') : 'bg-slate-300 dark:bg-slate-700'}`}
            >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'general':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <SectionHeader
                            title="General Configuration"
                            description="Manage basic platform details, regional settings, and system availability."
                            icon={Globe}
                            colorClass={{ bg: 'bg-blue-50 dark:bg-blue-900/30', text: 'text-blue-600 dark:text-blue-400' }}
                        />

                        {/* Platform Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4">Platform Identity</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 block">Platform Name</label>
                                        <div className="relative">
                                            <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input
                                                type="text"
                                                value={settings.platformName}
                                                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                                                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 block">Support Email</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input
                                                type="email"
                                                value={settings.supportEmail}
                                                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                                                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4">Regional Settings</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 block">Timezone</label>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <select
                                                value={settings.timezone}
                                                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                                                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none"
                                            >
                                                <option>Asia/Kolkata (GMT+05:30)</option>
                                                <option>America/New_York (GMT-05:00)</option>
                                                <option>Europe/London (GMT+00:00)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 block">Currency</label>
                                        <div className="relative">
                                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <select
                                                value={settings.currency}
                                                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                                                className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 appearance-none"
                                            >
                                                <option>INR (₹)</option>
                                                <option>USD ($)</option>
                                                <option>EUR (€)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Maintenance Mode */}
                        <div className={`p-6 rounded-2xl border ${settings.maintenanceMode ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800' : 'bg-slate-50 border-slate-200 dark:bg-slate-800/50 dark:border-slate-700'}`}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-xl ${settings.maintenanceMode ? 'bg-red-100 text-red-600' : 'bg-white dark:bg-slate-700 text-slate-500'} shadow-sm`}>
                                        <Server className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">System Maintenance Mode</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
                                            When enabled, the platform will be inaccessible to riders and drivers. Use this only during scheduled downtime or critical updates.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`text-sm font-bold ${settings.maintenanceMode ? 'text-red-600' : 'text-slate-400'}`}>
                                        {settings.maintenanceMode ? 'Active' : 'Inactive'}
                                    </span>
                                    <button
                                        onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                                        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${settings.maintenanceMode ? 'bg-red-600' : 'bg-slate-300 dark:bg-slate-600'}`}
                                    >
                                        <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${settings.maintenanceMode ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            </div>
                            {settings.maintenanceMode && (
                                <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/40 rounded-lg flex items-center gap-2 text-red-700 dark:text-red-300 text-sm font-medium animate-in slide-in-from-top-2">
                                    <AlertTriangle className="w-4 h-4" />
                                    Warning: Platform is currently effectively offline for end-users.
                                </div>
                            )}
                        </div>
                    </div>
                );

            case 'pricing':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <SectionHeader
                            title="Fares & Pricing Models"
                            description="Configure ride costs, commission rates, and surge pricing logic."
                            icon={CreditCard}
                            colorClass={{ bg: 'bg-emerald-50 dark:bg-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400' }}
                        />

                        {/* Standard Fares */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { label: 'Base Fare', value: settings.baseFare, unit: '₹', key: 'baseFare', desc: 'Starting price for every ride' },
                                { label: 'Per Km Rate', value: settings.perKmRate, unit: '₹/km', key: 'perKmRate', desc: 'Distance-based charge' },
                                { label: 'Waiting Charge', value: settings.waitingChargePerMin, unit: '₹/min', key: 'waitingChargePerMin', desc: 'Applied after 5 mins of waiting' },
                            ].map((item: any) => (
                                <div key={item.key} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-200 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400">{item.label}</label>
                                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{item.unit}</span>
                                    </div>
                                    <input
                                        type="number"
                                        value={item.value}
                                        onChange={(e) => setSettings({ ...settings, [item.key]: Number(e.target.value) })}
                                        className="w-full text-2xl font-bold bg-transparent text-slate-900 dark:text-white focus:outline-none border-b border-transparent focus:border-emerald-500 transition-all placeholder-slate-300"
                                    />
                                    <p className="text-[10px] text-slate-400 mt-2">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Advanced Pricing Rules */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                            <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Dynamic Pricing Rules</h3>
                            </div>
                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                                <Zap className="w-4 h-4 text-amber-500" /> Surge Multiplier
                                            </h4>
                                            <p className="text-xs text-slate-500 mt-1">Multiplies fare during high demand.</p>
                                        </div>
                                        <input
                                            type="number"
                                            value={settings.surgeMultiplier}
                                            step="0.1"
                                            onChange={(e) => setSettings({ ...settings, surgeMultiplier: Number(e.target.value) })}
                                            className="w-20 p-2 text-right font-bold bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                                        />
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500" style={{ width: `${(settings.surgeMultiplier / 3) * 100}%` }}></div>
                                    </div>
                                    <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
                                        <span>1.0x</span>
                                        <span>3.0x</span>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                                                <Server className="w-4 h-4 text-blue-500" /> Platform Commission
                                            </h4>
                                            <p className="text-xs text-slate-500 mt-1">Percentage cut from driver earnings.</p>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <input
                                                type="number"
                                                value={settings.platformCommission}
                                                onChange={(e) => setSettings({ ...settings, platformCommission: Number(e.target.value) })}
                                                className="w-16 p-2 text-right font-bold bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                                            />
                                            <span className="text-sm font-bold text-slate-500">%</span>
                                        </div>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500" style={{ width: `${settings.platformCommission * 2}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'notifications':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <SectionHeader
                            title="Notification Preferences"
                            description="Configure system alerts and communication channels."
                            icon={Bell}
                            colorClass={{ bg: 'bg-amber-50 dark:bg-amber-900/30', text: 'text-amber-600 dark:text-amber-400' }}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ToggleCard
                                title="Email Notifications"
                                description="Receive critical system updates via email."
                                checked={settings.emailAlerts}
                                onChange={() => setSettings({ ...settings, emailAlerts: !settings.emailAlerts })}
                            />
                            <ToggleCard
                                title="SMS Alerts"
                                description="Send OTPs and urgent alerts to phone."
                                checked={settings.smsAlerts}
                                onChange={() => setSettings({ ...settings, smsAlerts: !settings.smsAlerts })}
                            />
                            <ToggleCard
                                title="Push Notifications"
                                description="Enable app notifications for users."
                                checked={settings.pushNotifications}
                                onChange={() => setSettings({ ...settings, pushNotifications: !settings.pushNotifications })}
                            />
                            <ToggleCard
                                title="Escalation Alerts"
                                description="Notify admins when ticket is escalated."
                                checked={settings.escalationAlerts}
                                onChange={() => setSettings({ ...settings, escalationAlerts: !settings.escalationAlerts })}
                            />
                        </div>
                    </div>
                );

            case 'security':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <SectionHeader
                            title="Security & Compliance"
                            description="Manage access controls, authentication rules, and API keys."
                            icon={Shield}
                            colorClass={{ bg: 'bg-red-50 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400' }}
                        />

                        <div className="space-y-4">
                            <ToggleCard
                                title="Two-Factor Authentication (2FA)"
                                description="Require 2FA for all admin logins."
                                checked={settings.requireTwoFactor}
                                onChange={() => setSettings({ ...settings, requireTwoFactor: !settings.requireTwoFactor })}
                                type="critical"
                            />
                            <ToggleCard
                                title="Strict Session Timeout"
                                description="Auto-logout inactive users after 15 mins."
                                checked={settings.sessionTimeoutChalleng}
                                onChange={() => setSettings({ ...settings, sessionTimeoutChalleng: !settings.sessionTimeoutChalleng })}
                            />
                        </div>

                        {/* API Keys */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                <Key className="w-4 h-4 text-slate-500" /> API Access
                            </h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-sm font-mono rounded-lg border border-slate-100 dark:border-slate-700 break-all flex justify-between items-center gap-4">
                                <span>sk_live_51Msz...8s92Kls92</span>
                                <button className="text-xs font-bold text-blue-600 hover:text-blue-700">Regenerate</button>
                            </div>
                        </div>
                    </div>
                );

            case 'documents':
                return (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <SectionHeader
                            title="Documentation & Verification"
                            description="Rules for user verification and required documents."
                            icon={FileText}
                            colorClass={{ bg: 'bg-indigo-50 dark:bg-indigo-900/30', text: 'text-indigo-600 dark:text-indigo-400' }}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ToggleCard
                                title="Auto-Verify Documents"
                                description="Use AI to automatically approve standard IDs."
                                checked={settings.autoVerifyDocuments}
                                onChange={() => setSettings({ ...settings, autoVerifyDocuments: !settings.autoVerifyDocuments })}
                            />
                            <ToggleCard
                                title="Mandatory Police Verification"
                                description="Drivers must upload police clearance."
                                checked={settings.requirePoliceVerification}
                                onChange={() => setSettings({ ...settings, requirePoliceVerification: !settings.requirePoliceVerification })}
                                type="critical"
                            />
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    const tabs = [
        { id: 'general', label: 'General', icon: Globe },
        { id: 'pricing', label: 'Fares & Pricing', icon: CreditCard },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'documents', label: 'Documents', icon: FileText },
    ];

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-7xl mx-auto h-[calc(100vh-100px)] flex flex-col">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Platform Settings</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Configure system parameters, security protocols, and operational rules.</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleReset}
                            className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="w-4 h-4 border-2 border-white/30 dark:border-slate-900/30 border-t-white dark:border-t-slate-900 rounded-full animate-spin" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            Save Changes
                        </button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 flex-1 min-h-0">
                    {/* Left Sidebar Navigation */}
                    <div className="w-full lg:w-64 shrink-0 space-y-4">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 shadow-sm">
                            <div className="space-y-1">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id
                                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-700 dark:hover:text-slate-300'
                                            }`}
                                    >
                                        <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Status Card */}
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg">
                            <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" /> Config Status
                            </h4>
                            <div className="text-xs space-y-1 opacity-90">
                                <p>• System Online</p>
                                <p>• v2.4.0 (Latest)</p>
                                <p>• Next Backup: 02:00 AM</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Content Panel */}
                    <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
                        <div className="flex-1 overflow-y-auto p-8 relative">
                            {renderContent()}

                            {/* Save Success Toast */}
                            {showSaveSuccess && (
                                <div className="absolute bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                    <span className="text-sm font-bold">Configuration saved successfully</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
