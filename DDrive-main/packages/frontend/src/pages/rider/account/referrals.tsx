import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { FaArrowLeft, FaGift, FaCopy, FaShareAlt, FaUserCheck, FaClock } from 'react-icons/fa';

export default function Referrals() {
    const router = useRouter();
    const referralCode = 'JOHN2024';
    const [copied, setCopied] = useState(false);

    const rewards = {
        earned: 500,
        pending: 150
    };

    const referrals = [
        { id: 1, name: 'Suresh K.', status: 'completed', amount: 50, date: '2 Jan' },
        { id: 2, name: 'Priya M.', status: 'joined', amount: 50, date: '28 Dec' },
        { id: 3, name: 'Rahul V.', status: 'completed', amount: 50, date: '15 Dec' },
    ];

    const copyCode = () => {
        navigator.clipboard.writeText(referralCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Join me on DDrive!',
                text: `Use my code ${referralCode} to get ₹50 off your first ride!`,
                url: 'https://ddrive.app/invite'
            });
        } else {
            alert('Share not supported on this device');
        }
    };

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
                    <h1 className="text-sm font-bold text-slate-900">Refer & Earn</h1>
                </div>

                <div className="p-4 space-y-6">
                    {/* A. Referral Info */}
                    <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100 mb-6">
                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaGift size={28} />
                        </div>
                        <h2 className="text-lg font-bold text-slate-900 mb-1">Invite Friends, Get ₹50</h2>
                        <p className="text-xs text-slate-500 mb-6 px-4">Share your code with friends. When they take their first ride, you both get ₹50.</p>

                        {/* Code Box */}
                        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-3 flex items-center justify-between mb-4">
                            <div className="flex-1 text-center font-mono font-bold text-slate-900 tracking-wider text-base ml-8">
                                {referralCode}
                            </div>
                            <button
                                onClick={copyCode}
                                className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${copied ? 'bg-green-100 text-green-700' : 'bg-white text-slate-600 border border-slate-200'}`}
                            >
                                {copied ? 'Copied!' : <FaCopy />}
                            </button>
                        </div>

                        <button
                            onClick={handleShare}
                            className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-200 active:scale-95 transition-all flex items-center justify-center gap-2"
                        >
                            <FaShareAlt size={12} /> Share Code
                        </button>
                    </div>

                    {/* B. Rewards Summary */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Earned</div>
                            <div className="text-xl font-bold text-green-600">₹{rewards.earned}</div>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Pending</div>
                            <div className="text-xl font-bold text-amber-500">₹{rewards.pending}</div>
                        </div>
                    </div>

                    {/* C. Referral History */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Referral History</h3>
                        <div className="bg-white rounded-xl border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden">
                            {referrals.map((ref) => (
                                <div key={ref.id} className="p-3 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${ref.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-slate-50 text-slate-400'}`}>
                                            <span className="text-xs font-bold">{ref.name.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-900">{ref.name}</div>
                                            <div className="text-[10px] text-slate-500 font-medium">{ref.date}</div>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className={`text-xs font-bold ${ref.status === 'completed' ? 'text-green-600' : 'text-slate-400'}`}>
                                            {ref.status === 'completed' ? `+₹${ref.amount}` : 'Pending'}
                                        </div>
                                        <div className="text-[9px] font-medium text-slate-400 flex items-center justify-end gap-1 mt-0.5">
                                            {ref.status === 'completed' ? <FaUserCheck size={8} /> : <FaClock size={8} />}
                                            {ref.status === 'completed' ? 'Completed' : 'Joined'}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </RiderLayout>
    );
}
