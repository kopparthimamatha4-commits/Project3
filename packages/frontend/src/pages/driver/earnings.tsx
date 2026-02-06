
import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Wallet, TrendingUp, Calendar, CreditCard, ChevronRight,
    ArrowUpRight, ArrowDownLeft, Clock, AlertCircle, Building2,
    IndianRupee, Download, PieChart, BarChart2, HelpCircle, Filter,
    Gift, Star, Phone, Info, ChevronDown, MapPin, X
} from 'lucide-react';

import { useEffect } from 'react';
import { api } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

// --- INITIAL EMPTY STATE ---
const INITIAL_DATA = {
    driverId: "",
    date: new Date().toISOString().split('T')[0],
    summary: { // Derived from prompt data
        grossEarnings: 0,
        netEarnings: 0,
        trips: 0,
        onlineHours: '0h 0m',
        avgPerTrip: 0,
        currency: '₹'
    },
    incentives: 0,
    deductions: 0,
    wallet: {
        available: 0,
        pending: 0,
        onHold: 0
    },
    quickStats: [
        { label: 'Cash Collected', value: 450, icon: IndianRupee, color: 'neutral' },
        { label: 'Online Earnings', value: 590, icon: CreditCard, color: 'success' },
        { label: 'Incentives', value: 300, icon: Gift, color: 'success' },
        { label: 'Tips', value: 50, icon: Star, color: 'success' },
        { label: 'Deductions', value: -210, icon: AlertCircle, color: 'danger' },
    ],
    chartData: [
        { label: 'Mon', value: 0 },
        { label: 'Tue', value: 0 },
        { label: 'Wed', value: 0 },
        { label: 'Thu', value: 0 },
        { label: 'Fri', value: 0 },
        { label: 'Sat', value: 0 },
        { label: 'Sun', value: 0 },
    ],
    recentTrips: []
};

export default function DriverEarnings() {
    const [earningsData, setEarningsData] = useState(INITIAL_DATA);
    const [dateRange, setDateRange] = useState('Today');
    const [showBreakdown, setShowBreakdown] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState<any>(null);
    const { user } = useAuth();

    useEffect(() => {
        const fetchEarnings = async () => {
            try {
                // We use the profile endpoint as it contains the earnings summary
                const res = await api.get('/drivers/profile');
                if (res.success && res.data && res.data.earnings) {
                    const e = res.data.earnings;
                    const stats = res.data.statistics || {};

                    // Transform API data to UI structure
                    setEarningsData(prev => ({
                        ...prev,
                        driverId: user?.id || "",
                        summary: {
                            grossEarnings: e.today || 0, // Simplified mapping
                            netEarnings: e.today || 0,
                            trips: res.data.totalTrips || 0,
                            onlineHours: stats.onlineHours ? `${stats.onlineHours}h` : '0h 0m',
                            avgPerTrip: res.data.totalTrips > 0 ? Math.round((e.today || 0) / res.data.totalTrips) : 0,
                            currency: '₹'
                        },
                        // Update quick stats with real values
                        quickStats: [
                            { label: 'Cash Collected', value: 0, icon: DollarSign, color: 'neutral' }, // TODO: Add to API
                            { label: 'Online Earnings', value: e.today || 0, icon: CreditCard, color: 'success' },
                            { label: 'Incentives', value: 0, icon: Gift, color: 'success' },
                            { label: 'Tips', value: 0, icon: Star, color: 'success' },
                            { label: 'Deductions', value: 0, icon: AlertCircle, color: 'danger' },
                        ],
                        // Keep arrays empty for new users
                        recentTrips: [],
                        chartData: prev.chartData
                    }));
                }
            } catch (err) {
                console.error("Failed to fetch earnings", err);
            }
        };

        fetchEarnings();
    }, [user]);

    return (
        <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
            {/* Header - Matching Dashboard Header Style */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-20">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Earnings</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Track your growth and payouts
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors">
                            <Calendar size={14} />
                            <span>{dateRange}</span>
                            <ChevronDown size={12} />
                        </button>
                        <button className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors">
                            <HelpCircle size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-5 space-y-5">

                {/* 1. Wallet Action Card (Outside Main like Membership) */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-5 relative overflow-hidden">
                    {/* Decorative Background Blob - Blue/Purple Tint */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Wallet size={16} className="text-slate-600 dark:text-slate-400" />
                                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Wallet Balance</h3>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{earningsData.wallet.available}</span>
                                <span className="text-xs text-slate-500">Available</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">₹{earningsData.wallet.pending} pending clearance</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity">
                                Withdraw
                            </button>
                        </div>
                    </div>
                </div>

                {/* 2. MAIN ENCOMPASSING CARD */}
                <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6 relative overflow-hidden">
                    {/* Decorative Background Blobs */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

                    {/* A. Total Earnings Summary */}
                    <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Earnings Summary</h2>
                            <button
                                onClick={() => setShowBreakdown(true)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                            >
                                <PieChart size={14} />
                                Breakdown
                            </button>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                                <IndianRupee size={24} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-900 dark:text-white">₹{earningsData.summary.netEarnings.toLocaleString()}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">+12% vs yest</span>
                                    <span className="text-xs text-slate-400">• Net Earnings</span>
                                </div>
                            </div>
                        </div>

                        {/* Summary Grid */}
                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="p-1 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600">
                                        <BarChart2 size={12} />
                                    </div>
                                    <span className="text-xs text-slate-500 font-medium">Trips</span>
                                </div>
                                <p className="text-lg font-bold text-slate-900 dark:text-white">{earningsData.summary.trips}</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="p-1 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                                        <Clock size={12} />
                                    </div>
                                    <span className="text-xs text-slate-500 font-medium">Hours</span>
                                </div>
                                <p className="text-lg font-bold text-slate-900 dark:text-white">{earningsData.summary.onlineHours}</p>
                            </div>
                            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="p-1 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-600">
                                        <TrendingUp size={12} />
                                    </div>
                                    <span className="text-xs text-slate-500 font-medium">Avg/Trip</span>
                                </div>
                                <p className="text-lg font-bold text-slate-900 dark:text-white">₹{earningsData.summary.avgPerTrip}</p>
                            </div>
                        </div>
                    </div>

                    {/* B. Quick Stats (Horizontal Scroll) */}
                    <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Stats</h2>
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                            {earningsData.quickStats.map((stat, idx) => (
                                <div key={idx} className="min-w-[140px] p-3 bg-slate-50 dark:bg-slate-800 rounded-lg flex flex-col justify-between border border-slate-100 dark:border-slate-700/50 backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className={`p-1.5 rounded-md ${stat.color === 'success' ? 'bg-emerald-100 text-emerald-600' :
                                            stat.color === 'danger' ? 'bg-red-100 text-red-600' :
                                                'bg-slate-200 text-slate-600'
                                            }`}>
                                            <stat.icon size={14} />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase mb-0.5">{stat.label}</p>
                                        <p className={`text-base font-bold ${stat.color === 'danger' ? 'text-red-600' : 'text-slate-900 dark:text-white'
                                            }`}>
                                            {stat.value < 0 ? '-' : ''}₹{Math.abs(stat.value)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* C. Incentives Section */}
                    <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Active Incentives</h2>
                        <div className="p-4 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white relative overflow-hidden">
                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Gift size={14} className="text-yellow-300" />
                                        <span className="text-xs font-bold uppercase tracking-wide text-indigo-100">Daily Challenge</span>
                                    </div>
                                    <p className="font-bold text-lg">Complete 10 Trips</p>
                                    <p className="text-xs text-indigo-100">7/10 completed • Earn ₹300</p>
                                </div>
                                <div className="w-12 h-12 rounded-full border-4 border-white/20 flex items-center justify-center text-xs font-bold bg-white/10 backdrop-blur-sm">
                                    70%
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* D. Recent Trips */}
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Trips</h2>
                            <button className="text-xs font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                                View All <ChevronRight size={12} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {earningsData.recentTrips.length === 0 ? (
                                <div className="p-4 text-center text-slate-500 text-sm bg-slate-50 dark:bg-slate-800 rounded-lg">
                                    No recent trips
                                </div>
                            ) : (
                                earningsData.recentTrips.map((trip: any) => (
                                    <div key={trip.id} onClick={() => setSelectedTrip(trip)} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors backdrop-blur-sm bg-opacity-50 dark:bg-opacity-50">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                                                <MapPin size={14} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                                                    <span>{trip.pickup}</span>
                                                    <ChevronRight size={12} className="text-slate-400" />
                                                    <span>{trip.drop}</span>
                                                </div>
                                                <p className="text-xs text-slate-500">{trip.time} • {trip.mode}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">₹{trip.earning}</p>
                                            <p className="text-[10px] text-emerald-600 font-bold uppercase">Earned</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-slate-300 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
                            <Info size={16} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">Help & Support</p>
                            <p className="text-[10px] text-slate-500">FAQs & Issues</p>
                        </div>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-3 cursor-pointer hover:border-slate-300 transition-colors">
                        <div className="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
                            <Building2 size={16} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">Bank Details</p>
                            <p className="text-[10px] text-slate-500">Manage Payouts</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MODALS --- */}

            {/* Earnings Breakdown Modal */}
            {showBreakdown && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-md sm:rounded-2xl rounded-t-2xl p-6 shadow-2xl animate-in slide-in-from-bottom border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold">Earnings Breakdown</h3>
                            <button onClick={() => setShowBreakdown(false)} className="p-2 hover:bg-slate-100 rounded-full"><X size={20} /></button>
                        </div>
                        <div className="space-y-4">
                            <BreakdownItem label="Gross Earnings" value={`₹${earningsData.summary.grossEarnings}`} isBold />
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
                            <BreakdownItem label="Base Fare" value="₹0.00" />
                            <BreakdownItem label="Distance Fare" value="₹0.00" />
                            <BreakdownItem label="Surge Pricing" value="₹0.00" />
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
                            <BreakdownItem label="Platform Fee" value="-₹0.00" color="text-red-500" />
                            <BreakdownItem label="Tax (GST)" value="-₹0.00" color="text-red-500" />
                            <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
                            <BreakdownItem label="Incentives" value="+₹0.00" color="text-emerald-500" />
                            <BreakdownItem label="Tips" value="+₹0.00" color="text-emerald-500" />
                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                                <span className="text-lg font-bold">Net Earnings</span>
                                <span className="text-2xl font-bold text-emerald-600">₹{earningsData.summary.netEarnings}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Trip Details Modal (Simple) */}
            {selectedTrip && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-2xl p-6 shadow-xl border border-slate-200">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold">Trip Details</h3>
                            <button onClick={() => setSelectedTrip(null)}><X size={20} /></button>
                        </div>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between"><span className="text-slate-500">Trip ID</span><span className="font-mono">{selectedTrip.id}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Date</span><span>{earningsData.date}</span></div>
                            <div className="flex justify-between"><span className="text-slate-500">Time</span><span>{selectedTrip.time}</span></div>
                            <div className="p-3 bg-slate-50 rounded-lg mt-2">
                                <p className="font-bold mb-1">Fare Breakdown</p>
                                <div className="flex justify-between text-xs mb-1"><span>Trip Fare</span><span>₹{selectedTrip.fare}</span></div>
                                <div className="flex justify-between text-xs font-bold text-emerald-600 pt-1 border-t border-slate-200">
                                    <span>You Earned</span><span>₹{selectedTrip.earning}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

const BreakdownItem = ({ label, value, color = 'text-slate-900 dark:text-white', isBold = false }: any) => (
    <div className="flex justify-between items-center text-sm">
        <span className={`text-slate-500 ${isBold ? 'font-bold' : ''}`}>{label}</span>
        <span className={`${color} ${isBold ? 'font-bold' : 'font-medium'}`}>{value}</span>
    </div>
);

DriverEarnings.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout disableScroll={true}>{page}</DriverLayout>;
};
