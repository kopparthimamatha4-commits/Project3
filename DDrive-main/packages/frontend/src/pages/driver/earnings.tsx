import React, { useState, useEffect } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import {
    Wallet, TrendingUp, Calendar, Download, Clock, CheckCircle2, X, BarChart3, LineChart as LineChartIcon, Activity
} from 'lucide-react';
import {
    ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, AreaChart, Area
} from 'recharts';

// Dummy Data
const EARNINGS_DATA = {
    today: 1450,
    weekly: 9800,
    monthly: 38500,
    earningsBreakdown: [
        { name: 'Base Fare', value: 15000, color: '#047857' },
        { name: 'Distance', value: 12000, color: '#059669' },
        { name: 'Time', value: 6500, color: '#10b981' },
        { name: 'Tips', value: 5000, color: '#34d399' },
    ]
};

const WEEKLY_DATA = [
    { day: 'Mon', amount: 1200 },
    { day: 'Tue', amount: 1450 },
    { day: 'Wed', amount: 1100 },
    { day: 'Thu', amount: 1800 },
    { day: 'Fri', amount: 2100 },
    { day: 'Sat', amount: 2400 },
    { day: 'Sun', amount: 1900 },
];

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

type ChartType = 'line' | 'bar' | 'area';

const StatCard: React.FC<{
    label: string;
    value: string | number;
    icon: any;
    color: 'emerald' | 'blue' | 'purple' | 'yellow';
}> = ({ label, value, icon: Icon, color }) => {
    const bgClasses = {
        emerald: 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800/20',
        blue: 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800/20',
        purple: 'bg-purple-50/50 dark:bg-purple-900/10 border-purple-100 dark:border-purple-800/20',
        yellow: 'bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-800/20',
    };

    const iconColorClasses = {
        emerald: 'text-emerald-600 dark:text-emerald-400',
        blue: 'text-blue-600 dark:text-blue-400',
        purple: 'text-purple-600 dark:text-purple-400',
        yellow: 'text-yellow-600 dark:text-yellow-400',
    };

    return (
        <div className={`relative overflow-hidden p-4 rounded-xl border ${bgClasses[color]}`}>
            <div className={`absolute -right-6 -bottom-6 opacity-[0.05] ${iconColorClasses[color]}`}>
                <Icon size={80} strokeWidth={1} />
            </div>

            <div className="relative z-10 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg bg-white/60 dark:bg-white/5 flex items-center justify-center shadow-sm ${iconColorClasses[color]}`}>
                    <Icon size={20} />
                </div>
                <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">{label}</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{value}</p>
                </div>
            </div>
        </div>
    );
};

export default function DriverEarnings() {
    const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [chartType, setChartType] = useState<ChartType>('bar');

    // Prevent SSR issues with Recharts
    useEffect(() => {
        setIsMounted(true);
    }, []);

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

    const StatusBadge = ({ status }: { status: string }) => {
        const styles = {
            Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
            Processing: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
            Failed: "bg-emerald-100 text-emerald-500 dark:bg-emerald-900/30 dark:text-emerald-500"
        };
        return (
            <span className={`px-2 py-1 rounded text-xs font-medium ${styles[status as keyof typeof styles]}`}>
                {status}
            </span>
        );
    };

    const renderChart = () => {
        const commonProps = {
            data: WEEKLY_DATA,
        };

        const chartColor = '#047857';

        switch (chartType) {
            case 'line':
                return (
                    <LineChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                        <XAxis
                            dataKey="day"
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            axisLine={{ stroke: '#e2e8f0' }}
                        />
                        <YAxis
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            axisLine={{ stroke: '#e2e8f0' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1e293b',
                                border: 'none',
                                borderRadius: '6px',
                                color: '#fff',
                                fontSize: '12px'
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="amount"
                            stroke={chartColor}
                            strokeWidth={2}
                            dot={{ fill: chartColor, r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                );
            case 'area':
                return (
                    <AreaChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                        <XAxis
                            dataKey="day"
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            axisLine={{ stroke: '#e2e8f0' }}
                        />
                        <YAxis
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            axisLine={{ stroke: '#e2e8f0' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1e293b',
                                border: 'none',
                                borderRadius: '6px',
                                color: '#fff',
                                fontSize: '12px'
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="amount"
                            stroke={chartColor}
                            fill={chartColor}
                            fillOpacity={0.2}
                            strokeWidth={2}
                        />
                    </AreaChart>
                );
            default: // bar
                return (
                    <BarChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
                        <XAxis
                            dataKey="day"
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            axisLine={{ stroke: '#e2e8f0' }}
                        />
                        <YAxis
                            tick={{ fill: '#94a3b8', fontSize: 11 }}
                            axisLine={{ stroke: '#e2e8f0' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1e293b',
                                border: 'none',
                                borderRadius: '6px',
                                color: '#fff',
                                fontSize: '12px'
                            }}
                        />
                        <Bar dataKey="amount" fill={chartColor} radius={[4, 4, 0, 0]} />
                    </BarChart>
                );
        }
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                {/* Header */}
                <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white">Earnings & Wallet</h1>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Track your income and manage payouts
                    </p>
                </div>

                <div className="max-w-7xl mx-auto p-5">
                    {/* Single Encompassing Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">

                        {/* Wallet Balance Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Wallet Balance</h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Available for withdrawal</p>
                                </div>
                                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center">
                                    <Wallet size={18} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Available Balance</p>
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{WALLET_DATA.balance}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Pending</p>
                                    <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">₹{WALLET_DATA.pending}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Last Payout</p>
                                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{new Date(WALLET_DATA.lastPayout).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsPayoutModalOpen(true)}
                                className="mt-4 px-4 py-2 bg-emerald-800 dark:bg-emerald-700 text-white rounded-lg text-sm font-semibold hover:bg-emerald-900 dark:hover:bg-emerald-800 transition-colors"
                            >
                                Request Payout
                            </button>
                        </div>

                        {/* Stats Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Earnings Overview</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Today */}
                                <StatCard
                                    label="Today"
                                    value={`₹${EARNINGS_DATA.today}`}
                                    icon={TrendingUp}
                                    color="emerald"
                                />

                                {/* Weekly */}
                                <StatCard
                                    label="This Week"
                                    value={`₹${EARNINGS_DATA.weekly}`}
                                    icon={Calendar}
                                    color="blue"
                                />

                                {/* Monthly */}
                                <StatCard
                                    label="This Month"
                                    value={`₹${EARNINGS_DATA.monthly.toLocaleString()}`}
                                    icon={Wallet}
                                    color="purple"
                                />
                            </div>
                        </div>

                        {/* Charts Section */}
                        <div className="mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Weekly Earnings Chart */}
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Weekly Earnings</h2>
                                        <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                            <button
                                                onClick={() => setChartType('bar')}
                                                className={`p-1.5 rounded transition-colors ${chartType === 'bar'
                                                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                                    }`}
                                                title="Bar Chart"
                                            >
                                                <BarChart3 size={14} />
                                            </button>
                                            <button
                                                onClick={() => setChartType('line')}
                                                className={`p-1.5 rounded transition-colors ${chartType === 'line'
                                                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                                    }`}
                                                title="Line Chart"
                                            >
                                                <LineChartIcon size={14} />
                                            </button>
                                            <button
                                                onClick={() => setChartType('area')}
                                                className={`p-1.5 rounded transition-colors ${chartType === 'area'
                                                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                                    }`}
                                                title="Area Chart"
                                            >
                                                <Activity size={14} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="w-full h-56 min-h-[224px]">
                                        {isMounted ? (
                                            <ResponsiveContainer width="100%" height="100%" minHeight={224}>
                                                {renderChart()}
                                            </ResponsiveContainer>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <div className="w-6 h-6 border-3 border-slate-200 dark:border-slate-700 border-t-slate-600 rounded-full animate-spin"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Earnings Breakdown Pie Chart */}
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-6">Earnings Breakdown</h2>
                                    <div className="w-full h-56 min-h-[224px]">
                                        {isMounted ? (
                                            <ResponsiveContainer width="100%" height="100%" minHeight={224}>
                                                <PieChart>
                                                    <Pie
                                                        data={EARNINGS_DATA.earningsBreakdown}
                                                        cx="50%"
                                                        cy="50%"
                                                        labelLine={false}
                                                        label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                                                        outerRadius={70}
                                                        fill="#8884d8"
                                                        dataKey="value"
                                                    >
                                                        {EARNINGS_DATA.earningsBreakdown.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip
                                                        contentStyle={{
                                                            backgroundColor: '#1e293b',
                                                            border: 'none',
                                                            borderRadius: '6px',
                                                            color: '#fff',
                                                            fontSize: '12px'
                                                        }}
                                                    />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <div className="w-6 h-6 border-3 border-slate-200 dark:border-slate-700 border-t-slate-600 rounded-full animate-spin"></div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Legend */}
                                    <div className="grid grid-cols-2 gap-3 mt-4">
                                        {EARNINGS_DATA.earningsBreakdown.map((item, index) => (
                                            <div key={index} className="flex items-center gap-2">
                                                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                                <div>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.name}</p>
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">₹{item.value.toLocaleString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payout History */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Payout History</h2>
                                <button className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors">
                                    <Download size={14} />
                                    Export
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-slate-100 dark:border-slate-800">
                                            <th className="text-left py-2.5 px-3 text-xs font-semibold text-slate-600 dark:text-slate-400">Date</th>
                                            <th className="text-left py-2.5 px-3 text-xs font-semibold text-slate-600 dark:text-slate-400">Amount</th>
                                            <th className="text-left py-2.5 px-3 text-xs font-semibold text-slate-600 dark:text-slate-400">Reference</th>
                                            <th className="text-left py-2.5 px-3 text-xs font-semibold text-slate-600 dark:text-slate-400">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {PAYOUTS_DATA.map((payout) => (
                                            <tr key={payout.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                                <td className="py-2.5 px-3 text-sm text-slate-900 dark:text-white">
                                                    {new Date(payout.date).toLocaleDateString()}
                                                </td>
                                                <td className="py-2.5 px-3 text-sm font-semibold text-slate-900 dark:text-white">
                                                    ₹{payout.amount}
                                                </td>
                                                <td className="py-2.5 px-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
                                                    {payout.reference}
                                                </td>
                                                <td className="py-2.5 px-3">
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
            </div>

            {/* Payout Modal */}
            {isPayoutModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-lg max-w-md w-full p-6 shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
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
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 size={32} className="text-slate-700 dark:text-slate-300" />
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
                                        <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{WALLET_DATA.balance}</p>
                                    </div>

                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                        <p className="text-xs text-slate-600 dark:text-slate-400">
                                            <strong>Note:</strong> Payouts are processed within 2-3 business days. A processing fee of 2% will be deducted.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setIsPayoutModalOpen(false)}
                                        className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleRequestPayout}
                                        disabled={isProcessing}
                                        className="flex-1 py-2.5 rounded-lg bg-emerald-800 dark:bg-emerald-700 hover:bg-emerald-900 dark:hover:bg-emerald-800 text-white font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                                    >
                                        {isProcessing ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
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
        </>
    );
}

DriverEarnings.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
