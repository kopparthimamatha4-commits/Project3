import React, { useState } from 'react';
import { RiderLayout } from '@/components/rider/layout/RiderLayout';
import { Gift, Copy, Check, Share2, Users, Trophy, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function RiderReferrals() {
    const [copied, setCopied] = useState(false);
    const referralCode = 'RIDER2024XYZ';
    const referralLink = `https://ddrive.app/signup?ref=${referralCode}`;

    const stats = {
        totalReferrals: 12,
        successfulReferrals: 8,
        pendingReferrals: 4,
        totalEarned: 800,
        availableBalance: 500
    };

    const referralHistory = [
        { id: 1, name: 'Amit Kumar', status: 'completed', reward: 100, date: 'Dec 1, 2024' },
        { id: 2, name: 'Priya Sharma', status: 'completed', reward: 100, date: 'Nov 28, 2024' },
        { id: 3, name: 'Rahul Verma', status: 'pending', reward: 100, date: 'Nov 25, 2024' },
        { id: 4, name: 'Sneha Patel', status: 'completed', reward: 100, date: 'Nov 20, 2024' },
    ];

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Join D-Drive',
                    text: `Use my referral code ${referralCode} and get ₹100 off on your first ride!`,
                    url: referralLink
                });
            } catch (err) {
                console.log('Share failed:', err);
            }
        } else {
            handleCopy();
        }
    };

    return (
        <RiderLayout>
            <div className="min-h-full p-4 lg:p-8 bg-slate-50">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Header */}
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Refer & Earn</h1>
                        <p className="text-slate-500">Invite friends and earn rewards together</p>
                    </div>

                    {/* Referral Card */}
                    <div className="bg-gradient-to-br from-[#1A3A86] via-[#1A3A86] to-[#20B59A] rounded-2xl p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>

                        <div className="relative z-10 space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                    <Gift size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold">Give ₹100, Get ₹100</h2>
                                    <p className="text-white/80">Share the love of riding</p>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <p className="text-sm text-white/80 mb-2">Your Referral Code</p>
                                <div className="flex items-center justify-between gap-4">
                                    <code className="text-2xl font-bold tracking-wider">{referralCode}</code>
                                    <button
                                        onClick={handleCopy}
                                        className="px-4 py-2 bg-white text-[#1A3A86] rounded-lg font-bold hover:bg-white/90 transition-colors flex items-center gap-2"
                                    >
                                        {copied ? <Check size={18} /> : <Copy size={18} />}
                                        {copied ? 'Copied!' : 'Copy'}
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    onClick={handleShare}
                                    className="flex-1 bg-white text-[#1A3A86] hover:bg-white/90 font-bold"
                                >
                                    <Share2 size={18} className="mr-2" /> Share Link
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white rounded-xl border border-slate-200 p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1A3A86]">
                                    <Users size={20} />
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-slate-900">{stats.totalReferrals}</p>
                            <p className="text-sm text-slate-500">Total Referrals</p>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                    <Check size={20} />
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-slate-900">{stats.successfulReferrals}</p>
                            <p className="text-sm text-slate-500">Successful</p>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                    <Trophy size={20} />
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-slate-900">₹{stats.totalEarned}</p>
                            <p className="text-sm text-slate-500">Total Earned</p>
                        </div>

                        <div className="bg-white rounded-xl border border-slate-200 p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-[#20B59A]">
                                    <Gift size={20} />
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-slate-900">₹{stats.availableBalance}</p>
                            <p className="text-sm text-slate-500">Available</p>
                        </div>
                    </div>

                    {/* How it Works */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900">How It Works</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-[#1A3A86] mx-auto mb-4 text-2xl font-bold">
                                    1
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">Share Your Code</h3>
                                <p className="text-sm text-slate-500">Send your unique referral code to friends and family</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center text-[#20B59A] mx-auto mb-4 text-2xl font-bold">
                                    2
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">They Sign Up</h3>
                                <p className="text-sm text-slate-500">Your friend signs up using your code and gets ₹100 off</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-4 text-2xl font-bold">
                                    3
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">You Both Earn</h3>
                                <p className="text-sm text-slate-500">After their first ride, you both get ₹100 in wallet</p>
                            </div>
                        </div>
                    </div>

                    {/* Referral History */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="p-6 border-b border-slate-100">
                            <h2 className="text-lg font-bold text-slate-900">Referral History</h2>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {referralHistory.map((referral) => (
                                <div key={referral.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg">
                                            {referral.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{referral.name}</p>
                                            <p className="text-sm text-slate-500">{referral.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="font-bold text-slate-900">₹{referral.reward}</p>
                                            <p className={`text-xs font-bold ${referral.status === 'completed' ? 'text-green-600' : 'text-orange-600'}`}>
                                                {referral.status === 'completed' ? 'Completed' : 'Pending'}
                                            </p>
                                        </div>
                                        <ChevronRight size={20} className="text-slate-300" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Terms */}
                    <div className="bg-slate-100 rounded-xl p-6">
                        <h3 className="font-bold text-slate-900 mb-3">Terms & Conditions</h3>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li>• Referral bonus is credited after the referred user completes their first ride</li>
                            <li>• Maximum referral bonus per month is ₹5,000</li>
                            <li>• Referral code is valid for 90 days from the date of generation</li>
                            <li>• Bonus amount can be used for future rides or withdrawn to bank account</li>
                            <li>• D-Drive reserves the right to modify or cancel the referral program at any time</li>
                        </ul>
                    </div>

                </div>
            </div>
        </RiderLayout>
    );
}
