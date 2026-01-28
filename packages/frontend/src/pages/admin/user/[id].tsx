import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { ArrowLeft, Phone, Mail, MapPin, Calendar, Clock, CreditCard, ShieldCheck, Activity, X, ArrowUpRight } from 'lucide-react';

const RideHistoryModal = ({ history, onClose }: { history: any[], onClose: () => void }) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl m-4 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[80vh] border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ride History</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-4">
                        {history.length > 0 ? (
                            history.map((ride) => (
                                <div key={ride.id} className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center text-violet-600 dark:text-violet-400 font-bold text-xs shrink-0">
                                            Ride
                                        </div>
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1">
                                                    {ride.from} <ArrowUpRight className="w-3 h-3 text-slate-400" /> {ride.to}
                                                </p>
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${ride.status === 'Completed' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' :
                                                    ride.status === 'Cancelled' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                                                        'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                                                    }`}>{ride.status}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{ride.date}</p>
                                        </div>
                                    </div>
                                    <div className="font-bold text-slate-900 dark:text-white">{ride.amount}</div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 text-slate-500 dark:text-slate-400">No ride history available.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const UserProfile = () => {
    const router = useRouter();
    const { id } = router.query;
    const [showAllHistory, setShowAllHistory] = useState(false);

    // Mock User Data
    const user = {
        id: id || 'USR-000',
        name: 'Alice Johnson',
        email: 'alice.j@example.com',
        phone: '+91 98765 43210',
        status: 'active',
        rides: 42,
        spent: '₹12,450',
        lastActive: '2 hours ago',
        joined: 'Jan 2023',
        location: 'Bangalore, Indiranagar',
        avatar: 'https://ui-avatars.com/api/?name=Alice+Johnson&background=0D8ABC&color=fff',
        walletBalance: '₹450',
        paymentMethods: ['UPI', 'Credit Card (**** 1234)'],
        recentRides: [
            { id: 'TR-101', date: 'Today, 09:30 AM', from: 'Home', to: 'Office', amount: '₹150', status: 'Completed' },
            { id: 'TR-102', date: 'Yesterday, 06:15 PM', from: 'Office', to: 'Mall', amount: '₹220', status: 'Completed' },
            { id: 'TR-103', date: 'Oct 24, 02:00 PM', from: 'Mall', to: 'Home', amount: '₹180', status: 'Completed' },
        ],
        allHistory: [
            { id: 'TR-101', date: 'Today, 09:30 AM', from: 'Home', to: 'Office', amount: '₹150', status: 'Completed' },
            { id: 'TR-102', date: 'Yesterday, 06:15 PM', from: 'Office', to: 'Mall', amount: '₹220', status: 'Completed' },
            { id: 'TR-103', date: 'Oct 24, 02:00 PM', from: 'Mall', to: 'Home', amount: '₹180', status: 'Completed' },
            { id: 'TR-104', date: 'Oct 20, 10:00 AM', from: 'Home', to: 'Airport', amount: '₹850', status: 'Completed' },
            { id: 'TR-105', date: 'Oct 18, 08:30 PM', from: 'Airport', to: 'Home', amount: '₹800', status: 'Completed' },
            { id: 'TR-106', date: 'Oct 15, 05:00 PM', from: 'Work', to: 'Gym', amount: '₹80', status: 'Cancelled' },
            { id: 'TR-107', date: 'Oct 15, 09:00 AM', from: 'Gym', to: 'Work', amount: '₹90', status: 'Completed' },
        ]
    };

    return (
        <AdminLayout>
            {showAllHistory && (
                <RideHistoryModal
                    history={user.allHistory}
                    onClose={() => setShowAllHistory(false)}
                />
            )}

            <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
                {/* Header Back Button */}
                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span className="text-sm font-medium">Back to Users</span>
                </button>

                {/* Main Profile Header Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-violet-600 to-purple-600"></div>

                    <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 pt-12">
                        <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 shadow-lg bg-white dark:bg-slate-800 object-cover"
                        />
                        <div className="flex-1 text-center md:text-left mb-2">
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{user.name}</h1>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2 text-sm text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    {user.location}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    Joined {user.joined}
                                </span>
                                <div className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${user.status === 'active' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-700'}`}>
                                    {user.status}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mb-2">
                            <button onClick={() => window.location.href = `tel:${user.phone}`} className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg font-medium shadow-sm transition-colors">
                                <Phone className="w-4 h-4" />
                                Call
                            </button>
                            <button onClick={() => window.location.href = `mailto:${user.email}`} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 rounded-lg font-medium shadow-sm transition-colors">
                                <Mail className="w-4 h-4" />
                                Email
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column: Stats & Info */}
                    <div className="space-y-6">
                        {/* Key Metrics */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Activity</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-violet-100 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 rounded-lg">
                                            <Activity className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Rides</p>
                                            <p className="text-lg font-bold text-slate-900 dark:text-white">{user.rides}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-lg">
                                            <CreditCard className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Spent</p>
                                            <p className="text-lg font-bold text-slate-900 dark:text-white">{user.spent}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-lg">
                                            <Clock className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Last Active</p>
                                            <p className="text-lg font-bold text-slate-900 dark:text-white">{user.lastActive}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Wallet Info */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">Wallet</h3>
                            <div className="p-4 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 rounded-xl text-white mb-4 border border-slate-800 dark:border-slate-700">
                                <p className="text-slate-400 text-xs font-medium uppercase">Current Balance</p>
                                <p className="text-2xl font-bold mt-1">{user.walletBalance}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">Saved Methods</p>
                                {user.paymentMethods.map((method, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                                        <CreditCard className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                                        {method}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Middle & Right Column: Details & Rides */}
                    <div className="md:col-span-2 space-y-6">

                        {/* Recent Activity */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Rides</h3>
                            <div className="space-y-4">
                                {user.recentRides.map((ride) => (
                                    <div key={ride.id} className="flex items-center justify-between p-3 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center text-violet-600 dark:text-violet-400 font-bold text-xs">
                                                Go
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <p className="font-bold text-slate-900 dark:text-white text-sm">{ride.from} → {ride.to}</p>
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${ride.status === 'Completed' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' :
                                                        'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                                        }`}>{ride.status}</span>
                                                </div>
                                                <p className="text-xs text-slate-500 dark:text-slate-400">{ride.date}</p>
                                            </div>
                                        </div>
                                        <div className="font-bold text-slate-900 dark:text-white">{ride.amount}</div>
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => setShowAllHistory(true)}
                                className="w-full mt-4 py-2 text-sm text-violet-600 dark:text-violet-400 font-medium hover:bg-violet-50 dark:hover:bg-violet-900/20 rounded-lg transition-colors"
                            >
                                View All History
                            </button>
                        </div>

                        {/* Support Tickets or other info could go here in future */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 opacity-75">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Notes</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">No specific notes for this user.</p>
                        </div>

                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default UserProfile;
