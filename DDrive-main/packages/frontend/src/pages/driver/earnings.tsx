import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Wallet, TrendingUp, Calendar, Download, CreditCard,
    Clock, CheckCircle2, X, DollarSign, ArrowUpRight, ArrowDownRight,
    TrendingDown, BarChart3, PieChart as PieChartIcon, AlertCircle, Info, IndianRupee
} from 'lucide-react';
import {
    LineChart, Line, BarChart, Bar, AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';

// Dummy Data
const EARNINGS_DATA = {
    today: 1450,
    weekly: 9800,
    monthly: 38500,
    lifetime: 212000,
    earningsBreakdown: [
        { name: 'Base Fare', value: 15000, color: '#10b981' },
        { name: 'Distance', value: 12000, color: '#3b82f6' },
        { name: 'Time', value: 6500, color: '#f59e0b' },
        { name: 'Tips', value: 5000, color: '#8b5cf6' },
    ]
};

const WALLET_DATA = {
    balance: 3200,
    pending: 1200,
    lastPayout: "2024-12-05"
};

const PAYOUTS_DATA = [
    { id: 1, date: "2024-12-01", amount: 5000, status: "Completed", reference: "TXN12345" },
    { id: 2, date: "2024-11-24", amount: 4500, status: "Completed", reference: "TXN12340" },
    { id: 3, date: "2024-11-17", amount: 4800, status: "Failed", reference: "TXN12335" },
];

export default function DriverEarnings() {
    const [activeTab, setActiveTab] = useState<'today' | 'weekly' | 'monthly'>('weekly');
    const [chartType, setChartType] = useState<'line' | 'bar' | 'area'>('area');
    const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleRequestPayout = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setShowSuccess(true);
            setTimeout(() => {
                setShowSuccess(false);
                setIsPayoutModalOpen(false);
            }, 2000);
        }, 2000);
    };

    // Enhanced Chart Data for defined periods
    const GRAPH_DATA = {
        today: [
            { label: '8 AM', amount: 120 },
            { label: '10 AM', amount: 350 },
            { label: '12 PM', amount: 420 },
            { label: '2 PM', amount: 180 },
            { label: '4 PM', amount: 290 },
            { label: '6 PM', amount: 450 },
            { label: '8 PM', amount: 380 },
        ],
        weekly: [
            { label: 'Mon', amount: 1200 },
            { label: 'Tue', amount: 1450 },
            { label: 'Wed', amount: 1100 },
            { label: 'Thu', amount: 1800 },
            { label: 'Fri', amount: 2100 },
            { label: 'Sat', amount: 2400 },
            { label: 'Sun', amount: 1900 },
        ],
        monthly: [
            { label: 'Week 1', amount: 8500 },
            { label: 'Week 2', amount: 9200 },
            { label: 'Week 3', amount: 10500 },
            { label: 'Week 4', amount: 9800 },
        ]
    };

    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-500",
            Processing: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-500",
            Failed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-500"
        };
        return (
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${styles[status as keyof typeof styles]}`}>
                {status}
            </span>
        );
    };

    return (
        <DriverLayout>
            <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 to-emerald-50/20 dark:from-slate-950 dark:to-emerald-950/20">
                {/* Header */}
                <div className="p-6 pb-0">
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Earnings & Wallet</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                        Track your daily income, manage payouts, and view history.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-6 space-y-6">
                    {/* 1. Main Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Today */}
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-emerald-200 dark:hover:border-emerald-900 transition-colors group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <TrendingUp size={20} />
                                </div>
                                <span className="text-emerald-600 dark:text-emerald-400 text-xs font-bold bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">+12% vs yest</span>
                            </div>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Today's Earnings</p>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{EARNINGS_DATA.today}</h2>
                        </div>

                        {/* Weekly */}
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-blue-200 dark:hover:border-blue-900 transition-colors group">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Calendar size={20} />
                            </div>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">This Week</p>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{EARNINGS_DATA.weekly}</h2>
                        </div>

                        {/* Monthly (Changed from Lifetime) */}
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-purple-200 dark:hover:border-purple-900 transition-colors group">
                            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Wallet size={20} />
                            </div>
                            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">This Month</p>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹{EARNINGS_DATA.monthly.toLocaleString()}</h2>
                        </div>
                    </div>

                    {/* Maintenance & Insight Paragraph */}
                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-4 rounded-xl flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center shrink-0">
                            <AlertCircle size={18} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Earnings & Maintenance Insight</h3>
                            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                To ensure consistent performance and earnings, we recommend setting aside a portion of your <strong>daily, weekly, and monthly income</strong> for vehicle <strong>maintenance</strong>. Regular upkeep not only extends your vehicle's life but also guarantees a smoother experience for your riders, leading to better ratings and higher tier incentives.
                            </p>
                        </div>
                    </div>

                    {/* Earnings Chart */}
                    <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-1">
                                    Earnings Overview
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Visual representation of your earnings
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Time Period Selector */}
                                <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                    {(['today', 'weekly', 'monthly'] as const).map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all capitalize ${activeTab === tab
                                                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                                                }`}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Chart */}
                        <div className="h-48 flex items-end justify-between gap-2 mt-4">
                            {GRAPH_DATA[activeTab].map((data, idx) => {
                                const currentData = GRAPH_DATA[activeTab];
                                const maxAmount = Math.max(...currentData.map(d => d.amount));
                                const heightPercentage = maxAmount > 0 ? (data.amount / maxAmount) * 100 : 0;
                                return (
                                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                                        <div className="relative w-full h-full flex items-end">
                                            <div
                                                className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg relative overflow-hidden transition-all duration-500 ease-out group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/30"
                                                style={{ height: `${heightPercentage}%` }}
                                            >
                                                <div className="absolute inset-x-0 bottom-0 bg-emerald-500 opacity-80 h-full rounded-t-lg transform scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100"></div>
                                            </div>
                                            {/* Tooltip */}
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-xl">
                                                ₹{data.amount}
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 whitespace-nowrap">{data.label}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Earnings Breakdown & Wallet */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Earnings Breakdown Pie Chart */}
                        <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6">
                            <h2 className="text-xl font-black text-slate-900 dark:text-white mb-1">
                                Earnings Breakdown
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                                Distribution by earning type
                            </p>

                            <div className="h-64">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={EARNINGS_DATA.earningsBreakdown}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                            outerRadius={80}
                                            fill="#8884d8"
                                            dataKey="value"
                                        >
                                            {EARNINGS_DATA.earningsBreakdown.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-4">
                                {EARNINGS_DATA.earningsBreakdown.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{item.name}</p>
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">₹{item.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Wallet Card */}
                        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 shadow-lg rounded-2xl p-6 text-white">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-black mb-1">Wallet Balance</h2>
                                    <p className="text-xs opacity-90">Available for withdrawal</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                    <Wallet size={24} />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <p className="text-sm opacity-90 mb-1">Available Balance</p>
                                    <p className="text-4xl font-black">₹{WALLET_DATA.balance}</p>
                                </div>

                                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                                    <div>
                                        <p className="text-xs opacity-90">Pending</p>
                                        <p className="text-lg font-bold">₹{WALLET_DATA.pending}</p>
                                    </div>
                                    <Clock size={20} className="opacity-70" />
                                </div>

                                <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                                    <div>
                                        <p className="text-xs opacity-90">Last Payout</p>
                                        <p className="text-sm font-bold">{new Date(WALLET_DATA.lastPayout).toLocaleDateString()}</p>
                                    </div>
                                    <CheckCircle2 size={20} className="opacity-70" />
                                </div>

                                <button
                                    onClick={() => setIsPayoutModalOpen(true)}
                                    className="w-full py-3 bg-white text-emerald-700 rounded-lg font-bold hover:bg-emerald-50 transition-colors"
                                >
                                    Request Payout
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Payout History */}
                    <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-1">
                                    Payout History
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Recent withdrawal transactions
                                </p>
                            </div>
                            <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
                                <Download size={16} />
                                Export
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-200 dark:border-slate-700">
                                        <th className="text-left py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Date</th>
                                        <th className="text-left py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Amount</th>
                                        <th className="text-left py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Reference</th>
                                        <th className="text-left py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {PAYOUTS_DATA.map((payout) => (
                                        <tr key={payout.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="py-3 px-4 text-sm text-slate-900 dark:text-white">
                                                {new Date(payout.date).toLocaleDateString()}
                                            </td>
                                            <td className="py-3 px-4 text-sm font-bold text-slate-900 dark:text-white">
                                                ₹{payout.amount}
                                            </td>
                                            <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
                                                {payout.reference}
                                            </td>
                                            <td className="py-3 px-4">
                                                <StatusBadge status={payout.status} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payout Modal */}
            {isPayoutModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-black text-slate-900 dark:text-white">
                                Request Payout
                            </h2>
                            <button
                                onClick={() => setIsPayoutModalOpen(false)}
                                className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        {showSuccess ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 size={32} className="text-green-600" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                    Payout Requested!
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Your payout will be processed within 2-3 business days.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-4 mb-6">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Available Balance</p>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white">₹{WALLET_DATA.balance}</p>
                                    </div>

                                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                                        <p className="text-xs text-blue-700 dark:text-blue-400">
                                            <strong>Note:</strong> Payouts are processed within 2-3 business days. A processing fee of 2% will be deducted.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setIsPayoutModalOpen(false)}
                                        className="flex-1 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleRequestPayout}
                                        disabled={isProcessing}
                                        className="flex-1 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isProcessing ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Processing...
                                            </>
                                        ) : (
                                            'Confirm Payout'
                                        )}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </DriverLayout>
    );
}
