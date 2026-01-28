import React from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaGlobe, FaMapMarkerAlt, FaMoon, FaLock, FaEye, FaFileContract, FaShieldAlt, FaChevronRight } from 'react-icons/fa';

export default function Settings() {
    const router = useRouter();

    interface SettingsItem {
        icon: React.ReactNode;
        label: string;
        value?: string;
        disabled?: boolean;
        arrow?: boolean;
    }

    interface SettingsSection {
        title: string;
        items: SettingsItem[];
    }

    const sections: SettingsSection[] = [
        {
            title: 'App Preferences',
            items: [
                { icon: <FaGlobe />, label: 'Language', value: 'English' },
                { icon: <FaMapMarkerAlt />, label: 'Location Access', value: 'While using app' },
                { icon: <FaMoon />, label: 'Theme', value: 'Light Only', disabled: true },
            ]
        },
        {
            title: 'Privacy',
            items: [
                { icon: <FaLock />, label: 'Data Usage', value: 'Manage' },
                { icon: <FaEye />, label: 'Profile Visibility', value: 'Public' },
            ]
        },
        {
            title: 'Legal',
            items: [
                { icon: <FaFileContract />, label: 'Terms & Conditions', arrow: true },
                { icon: <FaShieldAlt />, label: 'Privacy Policy', arrow: true },
            ]
        }
    ];

    return (
        <RiderLayout showHeader={false}>
            <div className="min-h-screen bg-slate-50 pb-20">
                {/* Header */}
                <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-slate-100 sticky top-0 z-10">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 rounded-full hover:bg-slate-50 transition-colors text-slate-700"
                    >
                        <FaArrowLeft size={16} />
                    </button>
                    <h1 className="text-sm font-bold text-slate-900">Settings</h1>
                </div>

                <div className="p-4 space-y-6">
                    {sections.map((section, idx) => (
                        <div key={idx}>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{section.title}</h3>
                            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                                {section.items.map((item, i) => (
                                    <button
                                        key={i}
                                        disabled={item.disabled}
                                        className={`w-full p-4 border-b border-slate-50 last:border-0 flex items-center gap-3 text-left transition-colors ${item.disabled ? 'opacity-60 cursor-not-allowed' : 'hover:bg-slate-50'}`}
                                    >
                                        <div className="text-slate-400 text-sm">
                                            {item.icon}
                                        </div>
                                        <div className="flex-1 font-bold text-sm text-slate-900">
                                            {item.label}
                                        </div>
                                        {item.value && (
                                            <div className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                                {item.value}
                                            </div>
                                        )}
                                        {item.arrow && (
                                            <FaChevronRight size={12} className="text-slate-300" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="pt-4 text-center">
                        <p className="text-[10px] text-slate-400">DDrive for Rider v4.5.2</p>
                        <p className="text-[10px] text-slate-300 mt-1">© 2025 DeepDrive Inc.</p>
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
