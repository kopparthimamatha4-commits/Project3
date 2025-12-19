import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Wallet, TrendingUp, Calendar, Download, CreditCard,
    Clock, CheckCircle2, X, DollarSign, ArrowUpRight, ArrowDownRight,
    TrendingDown, BarChart3, PieChart as PieChartIcon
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
    weeklyChart: [
        { day: 'Mon', amount: 1200, trips: 8 },
        { day: 'Tue', amount: 1450, trips: 10 },
        { day: 'Wed', amount: 1100, trips: 7 },
        { day: 'Thu', amount: 1800, trips: 12 },
        { day: 'Fri', amount: 2100, trips: 14 },
        { day: 'Sat', amount: 2400, trips: 16 },
        { day: 'Sun', amount: 1900, trips: 13 },
    ],
    monthlyChart: [
        { week: 'Week 1', amount: 8500, trips: 58 },
        { week: 'Week 2', amount: 9200, trips: 62 },
        { week: 'Week 3', amount: 10100, trips: 68 },
        { week: 'Week 4', amount: 10700, trips: 72 },
    ],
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
    const [activeTab, setActiveTab] = useState<'weekly' | 'monthly'>('weekly');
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

    const chartData = activeTab === 'weekly' ? EARNINGS_DATA.weeklyChart : EARNINGS_DATA.monthlyChart;
    const xAxisKey = activeTab === 'weekly' ? 'day' : 'week';

    // Custom Tooltip
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-slate-900 shadow-lg rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                        {payload[0].payload[xAxisKey]}
                    </p>
                    <p className="text-sm font-black text-emerald-600">
                        ₹{payload[0].value}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        {payload[0].payload.trips} trips
                    </p>
                </div>
            );
        }
        return null;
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
                <div className="bg-white dark:bg-slate-900 shadow-sm p-6">
                    <div className="max-w-7xl mx-auto">
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                            Earnings
                        </h1>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Track your earnings and manage payouts
                        </p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-6 space-y-6">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <SummaryCard
                            icon={DollarSign}
                            label="Today"
                            amount={EARNINGS_DATA.today}
                            change={+12.5}
                            color="emerald"
                        />
                        <SummaryCard
                            icon={TrendingUp}
                            label="This Week"
                            amount={EARNINGS_DATA.weekly}
                            change={+8.3}
                            color="blue"
                        />
                        <SummaryCard
                            icon={Calendar}
                            label="This Month"
                            amount={EARNINGS_DATA.monthly}
                            change={+15.7}
                            color="purple"
                        />
                        <SummaryCard
                            icon={Wallet}
                            label="Lifetime"
                            amount={EARNINGS_DATA.lifetime}
                            change={null}
                            color="yellow"
                        />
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
                                {/* Chart Type Selector */}
                                <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                    {(['line', 'bar', 'area'] as const).map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => setChartType(type)}
                                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${chartType === type
                                                    ? 'bg-emerald-700 text-white'
                                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                                }`}
                                        >
                                            {type.charAt(0).toUpperCase() + type.slice(1)}
                                        </button>
                                    ))}
                                </div>

                                {/* Time Period Selector */}
                                <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                    <button
                                        onClick={() => setActiveTab('weekly')}
                                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${activeTab === 'weekly'
                                                ? 'bg-emerald-700 text-white'
                                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        Weekly
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('monthly')}
                                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${activeTab === 'monthly'
                                                ? 'bg-emerald-700 text-white'
                                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                            }`}
                                    >
                                        Monthly
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Chart */}
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                {chartType === 'line' ? (
                                    <LineChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                                        <XAxis
                                            dataKey={xAxisKey}
                                            stroke="#94a3b8"
                                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <YAxis
                                            stroke="#94a3b8"
                                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Line
                                            type="monotone"
                                            dataKey="amount"
                                            stroke="#10b981"
                                            strokeWidth={3}
                                            dot={{ fill: '#10b981', r: 5 }}
                                            activeDot={{ r: 7 }}
                                        />
                                    </LineChart>
                                ) : chartType === 'bar' ? (
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                                        <XAxis
                                            dataKey={xAxisKey}
                                            stroke="#94a3b8"
                                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <YAxis
                                            stroke="#94a3b8"
                                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Bar
                                            dataKey="amount"
                                            fill="#10b981"
                                            radius={[8, 8, 0, 0]}
                                        />
                                    </BarChart>
                                ) : (
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                                <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                                        <XAxis
                                            dataKey={xAxisKey}
                                            stroke="#94a3b8"
                                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <YAxis
                                            stroke="#94a3b8"
                                            style={{ fontSize: '12px', fontWeight: 'bold' }}
                                        />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Area
                                            type="monotone"
                                            dataKey="amount"
                                            stroke="#10b981"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorAmount)"
                                        />
                                    </AreaChart>
                                )}
                            </ResponsiveContainer>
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

// Summary Card Component
const SummaryCard: React.FC<{
    icon: any;
    label: string;
    amount: number;
    change: number | null;
    color: string;
}> = ({ icon: Icon, label, amount, change, color }) => {
    const colorClasses = {
        emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
        blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
        purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
        yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    };

    return (
        <div className="bg-white dark:bg-slate-900 shadow-lg rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClasses[color as keyof typeof colorClasses]}`}>
                    <Icon size={20} />
                </div>
                {change !== null && (
                    <div className={`flex items-center gap-1 text-xs font-bold ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {Math.abs(change)}%
                    </div>
                )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">₹{amount.toLocaleString()}</p>
        </div>
    );
};
