import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Button } from '@/components/ui/Button';
import { ShineButton } from '@/components/ui/ShineButton';
import { User, Bell, Shield, FileText, LogOut, ChevronRight, AlertTriangle, Smartphone, Trash2, Moon, Sun, Monitor, HelpCircle } from 'lucide-react';
import { useRouter } from 'next/router';
import { useTheme } from '@/context/ThemeContext';

// Dummy Settings Data
const SETTINGS_DATA = {
    notifications: {
        rides: true,
        earnings: true,
        safety: true,
        app_updates: false
    }
};

export default function DriverSettings() {
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const [notifications, setNotifications] = useState(SETTINGS_DATA.notifications);

    const handleToggle = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleLogout = () => {
        if (confirm("Are you sure you want to logout?")) {
            router.push('/');
        }
    };

    const handleDeleteAccount = () => {
        if (confirm("Are you sure you want to delete your account? This action is irreversible.")) {
            alert("Account deletion request submitted.");
        }
    };

    // Quick Component for Settings Section
    const SettingsSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</h3>
            </div>
            <div className="p-2 space-y-1">
                {children}
            </div>
        </div>
    );

    // Quick Component for a Setting Item
    const SettingItem = ({ icon: Icon, label, description, action, destructive = false, value }: any) => (
        <div
            onClick={typeof action === 'function' ? action : undefined}
            className={`flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-all cursor-pointer group ${destructive ? 'hover:bg-red-50 dark:hover:bg-red-900/10' : ''}`}
        >
            <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${destructive ? 'bg-red-50 text-red-500 group-hover:bg-red-100' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-white dark:group-hover:bg-slate-700 shadow-sm'}`}>
                    <Icon size={18} />
                </div>
                <div>
                    <p className={`text-sm font-bold ${destructive ? 'text-red-600' : 'text-slate-900 dark:text-white'}`}>{label}</p>
                    {description && <p className="text-xs text-slate-400 font-medium mt-0.5">{description}</p>}
                </div>
            </div>
            <div className="flex items-center gap-3">
                {value && <span className="text-xs font-bold text-slate-400">{value}</span>}
                {action && typeof action !== 'function' ? action : <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />}
            </div>
        </div>
    );

    // Helper Toggle Component (Inline)
    const Toggle = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
        <div
            onClick={(e) => { e.stopPropagation(); onChange(); }}
            className={`w-12 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${checked ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
            <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${checked ? 'translate-x-5' : 'translate-x-0'}`}></div>
        </div>
    );

    return (
        <DriverLayout>
            <div className="max-w-2xl mx-auto p-4 lg:p-8 space-y-2">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Settings</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-2">
                        Manage your account preferences and app settings.
                    </p>
                </div>

                {/* Account */}
                <SettingsSection title="Account & Security">
                    <SettingItem
                        icon={User}
                        label="Profile Information"
                        description="Name, Email, Phone"
                        action={() => router.push('/driver/profile')}
                    />
                    <SettingItem
                        icon={FileText}
                        label="Documents Management"
                        description="License, RC, Insurance"
                        action={() => router.push('/driver/documents')}
                    />
                    <SettingItem
                        icon={Smartphone}
                        label="Two-Factor Auth"
                        description="Enabled"
                        value="On"
                        action={() => { }}
                    />
                </SettingsSection>

                {/* App Preferences */}
                <SettingsSection title="App Preferences">
                    <SettingItem
                        icon={theme === 'dark' ? Moon : Sun}
                        label="Appearance"
                        description={theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                        action={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        value={theme === 'dark' ? 'Dark' : 'Light'}
                    />
                    <SettingItem
                        icon={Monitor}
                        label="Screen Wake Lock"
                        description="Keep screen on during rides"
                        action={<Toggle checked={true} onChange={() => { }} />}
                    />
                </SettingsSection>

                {/* Notifications */}
                <SettingsSection title="Notifications">
                    <SettingItem
                        icon={Bell}
                        label="Ride Requests"
                        action={<Toggle checked={notifications.rides} onChange={() => handleToggle('rides')} />}
                    />
                    <SettingItem
                        icon={DollarSignIcon}
                        label="Earnings Updates"
                        action={<Toggle checked={notifications.earnings} onChange={() => handleToggle('earnings')} />}
                    />
                    <SettingItem
                        icon={Shield}
                        label="Safety Alerts"
                        description="Critical safety notifications"
                        action={<Toggle checked={notifications.safety} onChange={() => handleToggle('safety')} />}
                    />
                </SettingsSection>

                {/* Support & Legal */}
                <SettingsSection title="Support & Legal">
                    <SettingItem icon={HelpCircle} label="Help Center" action={() => router.push('/driver/help')} />
                    <SettingItem icon={FileText} label="Terms of Service" action={() => { }} />
                    <SettingItem icon={FileText} label="Privacy Policy" action={() => { }} />
                </SettingsSection>

                {/* Logout Zone */}
                <div className="pt-6 space-y-4">
                    <ShineButton
                        text="LOG OUT"
                        onClick={handleLogout}
                        className="w-full h-14 rounded-xl font-bold tracking-widest bg-slate-900 dark:bg-white dark:text-slate-900"
                    />

                    <button
                        onClick={handleDeleteAccount}
                        className="w-full text-xs font-bold text-red-500 hover:text-red-600 py-4 opacity-60 hover:opacity-100 transition-opacity"
                    >
                        Delete Account Permanently
                    </button>
                </div>

                <div className="text-center pb-8">
                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">D-Drive Partner App • v2.4.0</p>
                </div>

            </div>
        </DriverLayout>
    );
}

// Simple Icon wrapper
const DollarSignIcon = (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
)
