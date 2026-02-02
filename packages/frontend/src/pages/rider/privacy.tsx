import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import {
    Shield, Eye, FileText, Download, Trash2,
    MapPin, Share2, AlertTriangle, ChevronRight, Check
} from 'lucide-react';
import { Modal } from '@/components/ui/Modal'; // Assuming Modal is available

export default function PrivacyPage() {
    // Toggles State
    const [privacySettings, setPrivacySettings] = useState({
        locationHistory: true,
        shareRideDetails: false,
        crashDetection: true,
        personalizedAds: false,
    });

    // Feature States
    const [showDownloadModal, setShowDownloadModal] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadSuccess, setDownloadSuccess] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [deleteSuccess, setDeleteSuccess] = useState(false);

    // Content Modal State
    const [showContentModal, setShowContentModal] = useState(false);
    const [modalContent, setModalContent] = useState<'privacy' | 'terms' | null>(null);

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

    const handleDownloadData = () => {
        setIsDownloading(true);
        setTimeout(() => {
            setIsDownloading(false);
            setDownloadSuccess(true);
        }, 1500);
    };

    const openDownloadModal = () => {
        setShowDownloadModal(true);
        setDownloadSuccess(false);
        setIsDownloading(false);
    }

    const handleDeleteHistory = () => {
        setDeleteSuccess(true);
        setShowDeleteConfirm(false);
        setTimeout(() => setDeleteSuccess(false), 3000);
    };

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
            {/* Header */}
            <div className="relative p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Privacy & Data</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Control how your data is used
                    </p>
                </div>

                {/* Polished Premium Wave Blob */}
                <div className="absolute top-0 right-0 h-full w-1/2 pointer-events-none overflow-hidden">
                    <svg viewBox="0 0 500 200" preserveAspectRatio="none" className="w-full h-full absolute top-0 right-0 text-sky-100/50 dark:text-sky-900/20 fill-current">
                        <defs>
                            <linearGradient id="header-gradient-privacy" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: 'rgb(224 242 254)' }} />
                                <stop offset="100%" style={{ stopColor: 'rgb(219 234 254)' }} />
                            </linearGradient>
                        </defs>
                        <path d="M500 0H0C20 60 120 180 280 140C400 110 460 200 500 200V0Z" fill="url(#header-gradient-privacy)" />
                    </svg>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5 pb-20">
                {/* Main Card */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 relative overflow-hidden">

                    {/* Privacy Controls Section */}
                    <SettingsSection title="Privacy Controls">
                        <SettingsItem
                            icon={MapPin}
                            label="Location History"
                            desc="Save recent destinations for quicker booking"
                            colorScheme="rose"
                            action={<Toggle checked={privacySettings.locationHistory} onChange={(v) => setPrivacySettings(prev => ({ ...prev, locationHistory: v }))} />}
                        />
                        <SettingsItem
                            icon={Share2}
                            label="Share Ride Details"
                            desc="Automatically share with trusted contacts"
                            colorScheme="blue"
                            action={<Toggle checked={privacySettings.shareRideDetails} onChange={(v) => setPrivacySettings(prev => ({ ...prev, shareRideDetails: v }))} />}
                        />
                        <SettingsItem
                            icon={AlertTriangle}
                            label="Crash Detection"
                            desc="Alert emergency contacts in case of crash"
                            colorScheme="amber"
                            action={<Toggle checked={privacySettings.crashDetection} onChange={(v) => setPrivacySettings(prev => ({ ...prev, crashDetection: v }))} />}
                        />
                        <SettingsItem
                            icon={Eye}
                            label="Personalized Ads"
                            desc="Allow data usage for promotions"
                            colorScheme="violet"
                            action={<Toggle checked={privacySettings.personalizedAds} onChange={(v) => setPrivacySettings(prev => ({ ...prev, personalizedAds: v }))} />}
                        />
                    </SettingsSection>

                    {/* Data Management Section */}
                    <SettingsSection title="Data Management">
                        <SettingsItem
                            icon={Download}
                            label="Download Your Data"
                            desc="Get a copy of your personal data"
                            colorScheme="emerald"
                            onClick={openDownloadModal}
                        />
                        <SettingsItem
                            icon={deleteSuccess ? Check : Trash2}
                            label={deleteSuccess ? "History Deleted!" : "Delete Search History"}
                            desc="Clear recent locations & searches"
                            isDestructive
                            onClick={() => setShowDeleteConfirm(true)}
                        />
                    </SettingsSection>

                    {/* Legal Documents Section */}
                    <SettingsSection title="Legal Documents">
                        <SettingsItem
                            icon={FileText}
                            label="Privacy Policy"
                            desc="Read about our data practices"
                            colorScheme="slate"
                            onClick={() => { setModalContent('privacy'); setShowContentModal(true); }}
                        />
                        <SettingsItem
                            icon={Shield}
                            label="Terms of Service"
                            desc="Rules and regulations"
                            colorScheme="slate"
                            onClick={() => { setModalContent('terms'); setShowContentModal(true); }}
                        />
                    </SettingsSection>

                </div>
            </div>

            {/* Legal Content Modal */}
            {showContentModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                {modalContent === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                            </h3>
                            <button
                                onClick={() => setShowContentModal(false)}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors font-bold text-slate-500"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto prose dark:prose-invert max-w-none">
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {modalContent === 'privacy' ? (
                                    <>
                                        <strong>1. Information Collection</strong><br />
                                        We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us.<br /><br />
                                        <strong>2. Information Use</strong><br />
                                        We may use the information we collect about you to: Provide, maintain, and improve our services, including, for example, to facilitate payments, send receipts, provide products and services you request (and send related information), develop new features, provide customer support to Users and Drivers, develop safety features, authenticate users, and send product updates and administrative messages.<br /><br />
                                        <strong>3. Information Sharing</strong><br />
                                        We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows: Through our Services - We may share your information with our Drivers to enable them to provide the Services you request.
                                    </>
                                ) : (
                                    <>
                                        <strong>1. Contractual Relationship</strong><br />
                                        These Terms of Use ("Terms") govern the access or use by you, an individual, from within any country in the world of applications, websites, content, products, and services made available by Rider.<br /><br />
                                        <strong>2. The Services</strong><br />
                                        The Services constitute a technology platform that enables users of Rider's mobile applications or websites provided as part of the Services to arrange and schedule transportation and/or logistics services with independent third party providers of such services.<br /><br />
                                        <strong>3. Your Use of the Services</strong><br />
                                        User Accounts. In order to use most aspects of the Services, you must register for and maintain an active personal user Services account ("Account"). You must be at least 18 years of age to obtain an Account.
                                    </>
                                )}
                            </p>
                        </div>
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 rounded-b-2xl">
                            <button
                                onClick={() => setShowContentModal(false)}
                                className="w-full py-3 bg-blue-900 dark:bg-blue-800 text-white font-bold rounded-xl hover:bg-blue-950 transition-colors shadow-lg shadow-blue-900/20"
                            >
                                I Understand
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm p-6 shadow-xl">
                        <div className="text-center mb-6">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
                                <Trash2 size={24} className="text-red-600 dark:text-red-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Clear Search History?</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                This will permanently remove all your recent search locations and ride history.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteHistory}
                                className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
                            >
                                Clear History
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Download Data Modal */}
            {showDownloadModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 w-full max-w-sm overflow-hidden relative">
                        {/* Premium Gradient Background Element */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                        <div className="p-6 relative z-10 text-center">
                            {downloadSuccess ? (
                                <div className="py-4">
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                                        <Check size={32} className="text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Data Sent!</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">
                                        Your personal data archive has been sent to your registered email address.
                                    </p>
                                    <button
                                        onClick={() => setShowDownloadModal(false)}
                                        className="w-full px-4 py-2.5 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold hover:bg-blue-950 dark:hover:bg-blue-900 transition-colors shadow-lg shadow-blue-900/20"
                                    >
                                        Done
                                    </button>
                                </div>
                            ) : (
                                <div className="py-2">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-6">
                                        <Download size={32} className="text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Download Data</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                                        A copy of your data can be sent to your registered email address. Would you like to proceed?
                                    </p>
                                    <div className="flex flex-col gap-3">
                                        <button
                                            onClick={handleDownloadData}
                                            disabled={isDownloading}
                                            className="w-full px-4 py-3 rounded-lg bg-blue-900 dark:bg-blue-800 text-white text-sm font-bold hover:bg-blue-950 dark:hover:bg-blue-900 transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2"
                                        >
                                            {isDownloading ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                    Sending...
                                                </>
                                            ) : (
                                                'Send to Email'
                                            )}
                                        </button>
                                        <button
                                            onClick={() => setShowDownloadModal(false)}
                                            className="w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-bold transition-colors"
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

        </div>
    );
}

PrivacyPage.getLayout = function getLayout(page: React.ReactElement) {
    return <RiderLayout>{page}</RiderLayout>;
};
