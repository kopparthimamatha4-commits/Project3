import React, { useState, useRef, useEffect } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Bell, Lock, Globe, Moon, Shield, ChevronRight, LogOut,
    User, Mail, Smartphone, Eye, AlertTriangle, Check, X,
    ChevronDown, ChevronUp, MapPin, CreditCard, Share2, ArrowLeft
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { LogoutDoorIcon } from '@/components/ui/LogoutDoorIcon';
import { useRouter } from 'next/router';
import { useTheme } from '@/context/ThemeContext';
import { Modal } from '@/components/ui/Modal';

export default function RiderSettings() {
    const router = useRouter();
    const { logout } = useAuth();
    const { theme, setTheme } = useTheme();

    // State
    const [pushNotif, setPushNotif] = useState(true);
    const [emailNotif, setEmailNotif] = useState(false);
    const [locationServices, setLocationServices] = useState(true);

    // Profile State
    const [profile, setProfile] = useState({
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        email: 'rajesh.kumar@example.com'
    });

    // App Preferences State
    const [language, setLanguage] = useState('English');
    const [is2FAEnabled, setIs2FAEnabled] = useState(true);

    // Trusted Contacts State
    const [contacts, setContacts] = useState([
        { id: 1, name: 'Priya Kumar', relation: 'Sister', phone: '+91 98765 09876' },
        { id: 2, name: 'Amit Singh', relation: 'Friend', phone: '+91 98765 12345' }
    ]);

    // Modal States
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const [show2FAModal, setShow2FAModal] = useState(false);
    const [showContactsModal, setShowContactsModal] = useState(false);
    const [authStage, setAuthStage] = useState<'info' | 'verify' | 'success' | 'disable'>('info');
    const [verificationCode, setVerificationCode] = useState('');

    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordData, setPasswordData] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    const [newContact, setNewContact] = useState({ name: '', phone: '', relation: '' });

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
        isDestructive = false,
        colorScheme = 'blue'
    }: {
        icon: any,
        label: string,
        desc?: string,
        action?: React.ReactNode,
        onClick?: () => void,
        isDestructive?: boolean,
        colorScheme?: 'blue' | 'amber' | 'indigo' | 'emerald' | 'rose' | 'slate' | 'violet' | 'sky'
    }) => {
        const colors = {
            blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
            amber: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
            indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
            emerald: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
            rose: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
            slate: 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400',
            violet: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400',
            sky: 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400'
        };

        return (
            <div
                onClick={onClick}
                className={`p-4 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer group bg-white dark:bg-slate-900 ${isDestructive ? 'hover:bg-red-50 dark:hover:bg-red-900/10 hover:border-red-200 dark:hover:border-red-800' : ''}`}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${isDestructive
                            ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                            : `${colors[colorScheme]} group-hover:bg-white dark:group-hover:bg-slate-700 border border-slate-100 dark:border-slate-700`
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
                    <div className="flex items-center gap-3 shrink-0">
                        {action}
                        <ChevronRight size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-slate-500 dark:group-hover:text-slate-400 transition-colors" />
                    </div>
                </div>
            </div>
        );
    };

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

                        {/* Profile Section */}
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-400 border-2 border-white dark:border-slate-800 shadow-sm font-bold text-xl relative">
                                        {profile.name.split(' ').map(n => n[0]).join('')}
                                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{profile.name}</h2>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{profile.phone}</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 flex items-center gap-1">
                                                ★ 4.8 Rating
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        router.push('/rider/profile');
                                    }}
                                    className="px-4 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 text-xs font-bold transition-colors"
                                >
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
                                colorScheme="amber"
                                action={<Toggle checked={pushNotif} onChange={setPushNotif} />}
                            />
                            <SettingsItem
                                icon={Globe}
                                label="Language"
                                desc={language}
                                colorScheme="indigo"
                                onClick={() => setShowLanguageModal(true)}
                                action={
                                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                                        {language === 'English' ? 'EN' : language === 'Hindi' ? 'HI' : language === 'Spanish' ? 'ES' : 'EN'} <ChevronDown size={12} />
                                    </span>
                                }
                            />
                            <SettingsItem
                                icon={Moon}
                                label="Dark Mode"
                                desc="Switch app appearance"
                                colorScheme="violet"
                                action={<Toggle checked={theme === 'dark'} onChange={(v) => setTheme(v ? 'dark' : 'light')} />}
                            />
                        </SettingsSection>

                        {/* Security */}
                        <SettingsSection title="Security & Privacy">
                            <SettingsItem
                                icon={Lock}
                                label="Change Password"
                                desc="Last updated: 2 months ago"
                                colorScheme="sky"
                                onClick={() => setShowPasswordModal(true)}
                            />
                            <SettingsItem
                                icon={Shield}
                                label="Two-Factor Authentication"
                                desc="Add an extra layer of security"
                                colorScheme="emerald"
                                onClick={() => {
                                    setAuthStage(is2FAEnabled ? 'info' : 'info'); // Starts from Info stage for setup
                                    setShow2FAModal(true);
                                }}
                                action={
                                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${is2FAEnabled ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                                        {is2FAEnabled ? 'Active' : 'Inactive'}
                                    </span>
                                }
                            />
                            <SettingsItem
                                icon={MapPin}
                                label="Location Services"
                                desc="Manage location permissions"
                                colorScheme="rose"
                                action={<Toggle checked={locationServices} onChange={setLocationServices} />}
                            />
                            <SettingsItem
                                icon={Share2}
                                label="Trusted Contacts"
                                desc={`${contacts.length} primary contacts`}
                                colorScheme="blue"
                                onClick={() => setShowContactsModal(true)}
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


            {/* Language Modal */}
            <Modal
                isOpen={showLanguageModal}
                onClose={() => setShowLanguageModal(false)}
                title="Select Language"
            >
                <div className="space-y-2">
                    {['English', 'Hindi', 'Spanish', 'French'].map((lang) => (
                        <button
                            key={lang}
                            onClick={() => {
                                setLanguage(lang);
                                setShowLanguageModal(false);
                            }}
                            className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${language === lang
                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-500'
                                : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                        >
                            <span className={`font-semibold ${language === lang ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'}`}>
                                {lang}
                            </span>
                            {language === lang && <Check size={18} className="text-blue-600 dark:text-blue-400" />}
                        </button>
                    ))}
                </div>
            </Modal>

            {/* 2FA Modal - Manual Flow (v4) */}
            <Modal
                isOpen={show2FAModal}
                onClose={() => {
                    setShow2FAModal(false);
                    setAuthStage('info');
                    setVerificationCode('');
                }}
                title={
                    <div className="flex items-center gap-3">
                        {(authStage === 'disable' || authStage === 'verify') && (
                            <button
                                onClick={() => setAuthStage('info')}
                                className="p-1.5 -ml-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                <ArrowLeft size={18} className="text-slate-500" />
                            </button>
                        )}
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Two-Factor Auth
                        </h2>
                    </div>
                }
            >

                {authStage === 'info' && (
                    <div className="py-2">
                        <p className="text-[14px] text-slate-500 dark:text-slate-400 mb-8 text-center leading-relaxed font-medium">
                            {is2FAEnabled
                                ? "Your account is currently protected with an extra layer of security."
                                : "Add an extra layer of security by requiring a verification code whenever you sign in."}
                        </p>

                        <div className="flex gap-4">
                            {is2FAEnabled ? (
                                <button
                                    onClick={() => setAuthStage('disable')}
                                    className="flex-1 py-3 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold shadow-soft hover:shadow-lg transition-all active:scale-[0.98]"
                                >
                                    Disable 2FA
                                </button>
                            ) : (
                                <button
                                    onClick={() => setAuthStage('verify')}
                                    className="flex-1 py-3 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold shadow-soft hover:shadow-lg transition-all active:scale-[0.98]"
                                >
                                    Set Up Now
                                </button>
                            )}
                            <button
                                onClick={() => setShow2FAModal(false)}
                                className="flex-1 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-[0.98]"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {authStage === 'verify' && (
                    <div className="py-2">
                        <p className="text-[14px] text-slate-500 dark:text-slate-400 mb-8 text-center leading-relaxed font-medium">
                            Enter the 6-digit code sent to your phone <br />
                            <span className="font-bold text-slate-900 dark:text-white">{profile.phone}</span>
                        </p>

                        <div className="relative flex justify-center mb-8" onClick={(e) => e.stopPropagation()}>
                            <input
                                type="tel"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                value={verificationCode}
                                onChange={(e) => {
                                    const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
                                    setVerificationCode(val);
                                }}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                autoFocus
                            />

                            <div className="flex gap-2">
                                {[0, 1, 2, 3, 4, 5].map((idx) => (
                                    <div
                                        key={idx}
                                        className={`w-11 h-14 rounded-xl border flex items-center justify-center text-xl font-bold transition-all
                                            ${verificationCode.length === idx ? 'border-blue-900 bg-blue-50/20 dark:border-blue-500' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}
                                            ${verificationCode[idx] ? 'text-slate-900 dark:text-white' : 'text-slate-300'}
                                        `}
                                    >
                                        {verificationCode[idx] || ''}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    if (verificationCode.length === 6) {
                                        setIs2FAEnabled(true);
                                        setAuthStage('success');
                                    }
                                }}
                                disabled={verificationCode.length !== 6}
                                className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all active:scale-[0.98] ${verificationCode.length === 6 ? 'bg-blue-900 dark:bg-blue-800 text-white shadow-soft hover:shadow-lg' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                            >
                                Verify & Enable
                            </button>
                            <button
                                onClick={() => setAuthStage('info')}
                                className="flex-1 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-[0.98]"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {authStage === 'disable' && (
                    <div className="py-2">
                        <p className="text-[14px] text-slate-500 dark:text-slate-400 mb-8 text-center leading-relaxed font-medium px-4">
                            Disabling this will lower your account security. Are you absolutely sure?
                        </p>

                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    setIs2FAEnabled(false);
                                    setAuthStage('success');
                                }}
                                className="flex-1 py-3 rounded-lg bg-red-600 text-white text-sm font-bold shadow-soft hover:shadow-lg transition-all active:scale-[0.98]"
                            >
                                Disable
                            </button>
                            <button
                                onClick={() => setAuthStage('info')}
                                className="flex-1 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-[0.98]"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {authStage === 'success' && (
                    <div className="py-6 text-center">
                        <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-6 mx-auto text-blue-900 dark:text-blue-400">
                            <Check size={32} strokeWidth={3} />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {is2FAEnabled ? '2FA Enabled!' : '2FA Disabled'}
                        </h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
                            {is2FAEnabled ? 'Your account is now secure.' : 'Security updated successfully.'}
                        </p>
                        <button
                            onClick={() => {
                                setShow2FAModal(false);
                                setAuthStage('info');
                                setVerificationCode('');
                            }}
                            className="w-full py-3 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold shadow-soft hover:shadow-lg transition-all active:scale-[0.98]"
                        >
                            Done
                        </button>
                    </div>
                )}
            </Modal>

            {/* Trusted Contacts Modal */}
            <Modal
                isOpen={showContactsModal}
                onClose={() => setShowContactsModal(false)}
                title={<span className="text-xl font-bold">Trusted Contacts</span>}
            >
                <div className="py-1">
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mb-6 text-center leading-relaxed font-medium px-4">
                        Share your ride status automatically with these people for added safety.
                    </p>

                    <div className="space-y-1.5 mb-6">
                        {contacts.map((contact) => (
                            <div
                                key={contact.id}
                                className="flex items-center justify-between p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 transition-all hover:bg-slate-50 dark:hover:bg-slate-800/50 group"
                            >
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-white font-bold text-[11px] shadow-sm">
                                        {contact.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-[12px] font-bold text-slate-900 dark:text-white leading-tight">{contact.name}</p>
                                        <p className="text-[9px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium">{contact.relation} • {contact.phone}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setContacts(contacts.filter(c => c.id !== contact.id))}
                                    className="p-1 text-slate-300 hover:text-red-500 transition-colors"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500 mb-4">Add New Contact</p>
                        <div className="space-y-3">
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={newContact.name}
                                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg text-[12px] focus:ring-1 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all placeholder:text-slate-400"
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    type="text"
                                    placeholder="Relationship"
                                    value={newContact.relation}
                                    onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg text-[12px] focus:ring-1 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all placeholder:text-slate-400"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone"
                                    value={newContact.phone}
                                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg text-[12px] focus:ring-1 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all placeholder:text-slate-400"
                                />
                            </div>
                            <button
                                onClick={() => {
                                    if (newContact.name && newContact.phone) {
                                        setContacts([...contacts, { ...newContact, id: Date.now() }]);
                                        setNewContact({ name: '', phone: '', relation: '' });
                                    }
                                }}
                                className="w-full py-2.5 mt-1 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-[12px] font-bold shadow-soft hover:shadow-lg transition-all active:scale-[0.98]"
                            >
                                Add Contact
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Change Password Modal */}
            <Modal
                isOpen={showPasswordModal}
                onClose={() => {
                    setShowPasswordModal(false);
                    setPasswordData({ current: '', new: '', confirm: '' });
                }}
                title={<span className="text-xl font-bold">Change Password</span>}
            >
                <div className="py-2">
                    <div className="space-y-5">
                        <div>
                            <label className="text-xs font-bold text-slate-900 dark:text-white mb-2 block">Current Password</label>
                            <input
                                type="password"
                                placeholder="Enter current password"
                                value={passwordData.current}
                                onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-colors placeholder:text-slate-300"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-900 dark:text-white mb-2 block">New Password</label>
                            <input
                                type="password"
                                placeholder="Enter new password"
                                value={passwordData.new}
                                onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-colors placeholder:text-slate-300"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-900 dark:text-white mb-2 block">Confirm New Password</label>
                            <input
                                type="password"
                                placeholder="Confirm new password"
                                value={passwordData.confirm}
                                onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-colors placeholder:text-slate-300"
                            />
                        </div>

                        <div className="flex gap-3 pt-4">
                            <button
                                onClick={() => {
                                    setShowPasswordModal(false);
                                    setPasswordData({ current: '', new: '', confirm: '' });
                                }}
                                className="flex-1 py-3 rounded-lg bg-blue-900 text-white text-sm font-bold hover:bg-blue-800 transition-all shadow-md active:scale-[0.98]"
                            >
                                Change Password
                            </button>
                            <button
                                onClick={() => setShowPasswordModal(false)}
                                className="px-6 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Logout Modal */}
            {showLogoutModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-md overflow-hidden relative text-left">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Confirm Logout</h3>
                        </div>
                        <div className="p-6 relative z-10">
                            <div className="text-center py-4">
                                <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4 group">
                                    <LogoutDoorIcon className="w-8 h-8 text-red-600 dark:text-red-400" />
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 font-medium text-center">
                                    Are you sure you want to log out?
                                </p>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            logout();
                                            router.push('/login');
                                        }}
                                        className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-all shadow-md shadow-red-200 dark:shadow-none"
                                    >
                                        Log Out
                                    </button>
                                    <button
                                        onClick={() => setShowLogoutModal(false)}
                                        className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold transition-all"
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
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 text-center">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                        <div className="p-6 relative z-10">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4 text-red-600 dark:text-red-400 mx-auto">
                                <AlertTriangle size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Delete Account?</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
                                This action is permanent and cannot be undone. All your ride history and wallet balance will be lost.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        // Handle delete logic
                                        setShowDeleteModal(false);
                                    }}
                                    className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-all shadow-md shadow-red-200 dark:shadow-none"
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
