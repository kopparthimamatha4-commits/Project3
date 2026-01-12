import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaCar, FaTags, FaWallet, FaShieldAlt } from 'react-icons/fa';

export default function Notifications() {
    const router = useRouter();
    const [preferences, setPreferences] = useState({
        rides: true,
        promos: true,
        payments: true,
        safety: true
    });

    const toggle = (key: keyof typeof preferences) => {
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
        // Simulate auto-save
        console.log('Saved preference:', key, !preferences[key]);
    };

    const items = [
        { key: 'rides', label: 'Ride Updates', sub: 'Status, driver arrival, trip details', icon: <FaCar size={14} /> },
        { key: 'promos', label: 'Promotions', sub: 'Offers, discounts, coupons', icon: <FaTags size={14} /> },
        { key: 'payments', label: 'Payment Alerts', sub: 'Receipts, refunds, charges', icon: <FaWallet size={14} /> },
        { key: 'safety', label: 'Safety Alerts', sub: 'Emergency contacts, SOS info', icon: <FaShieldAlt size={14} /> },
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
                    <h1 className="text-sm font-bold text-slate-900">Notification Settings</h1>
                </div>

                <div className="p-4">
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                        {items.map((item) => (
                            <div key={item.key} className="p-4 border-b border-slate-50 last:border-0 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-900">{item.label}</div>
                                        <div className="text-[10px] text-slate-400 font-medium">{item.sub}</div>
                                    </div>
                                </div>

                                {/* Toggle Switch */}
                                <button
                                    onClick={() => toggle(item.key as keyof typeof preferences)}
                                    className={`w-10 h-6 rounded-full p-1 transition-colors relative ${preferences[item.key as keyof typeof preferences] ? 'bg-green-500' : 'bg-slate-200'}`}
                                >
                                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${preferences[item.key as keyof typeof preferences] ? 'translate-x-4' : 'translate-x-0'}`} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-3 px-2 text-center">
                        Push notifications are sent to your specific device settings.
                    </p>
                </div>
            </div>
        </RiderLayout>
    );
}
