import React, { useState } from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import {
    Wallet,
    ArrowDownLeft,
    ArrowUpRight,
    IndianRupee,
    Download,
    Calendar,
    Search,
    Filter,
    Clock,
    CheckCircle2,
    XCircle,
    TrendingUp,
    X,
    ChevronRight,
    MoreVertical
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- Mock Data ---
const revenueDataWeekly = [
    { name: 'Mon', revenue: 15400, payouts: 8200 },
    { name: 'Tue', revenue: 12300, payouts: 6500 },
    { name: 'Wed', revenue: 18900, payouts: 9800 },
    { name: 'Thu', revenue: 14500, payouts: 7100 },
    { name: 'Fri', revenue: 21200, payouts: 11500 },
    { name: 'Sat', revenue: 24500, payouts: 13200 },
    { name: 'Sun', revenue: 19800, payouts: 10400 },
];

const revenueDataMonthly = [
    { name: 'Week 1', revenue: 105400, payouts: 58200 },
    { name: 'Week 2', revenue: 122300, payouts: 66500 },
    { name: 'Week 3', revenue: 118900, payouts: 59800 },
    { name: 'Week 4', revenue: 144500, payouts: 77100 },
];

const revenueDataToday = [
    { name: '08:00', revenue: 1200, payouts: 400 },
    { name: '10:00', revenue: 3500, payouts: 1500 },
    { name: '12:00', revenue: 4800, payouts: 2200 },
    { name: '14:00', revenue: 4100, payouts: 1800 },
    { name: '16:00', revenue: 5600, payouts: 2900 },
    { name: '18:00', revenue: 6200, payouts: 3100 },
    { name: '20:00', revenue: 5100, payouts: 2500 },
];

const mockTransactions = [
    { id: 'TXN-001', date: 'Today, 10:23 AM', type: 'Payout', recipient: 'James Wilson', amount: '₹1,240', status: 'pending' },
    { id: 'TXN-002', date: 'Today, 09:45 AM', type: 'Commission', recipient: 'Platform', amount: '₹85', status: 'completed' },
    { id: 'TXN-003', date: 'Yesterday, 06:30 PM', type: 'Payout', recipient: 'Rahul Sharma', amount: '₹2,450', status: 'completed' },
    { id: 'TXN-004', date: 'Yesterday, 04:15 PM', type: 'Refund', recipient: 'Alice Johnson', amount: '₹120', status: 'failed' },
    { id: 'TXN-005', date: 'Dec 28, 02:20 PM', type: 'Payout', recipient: 'Amit Patel', amount: '₹890', status: 'completed' },
    { id: 'TXN-006', date: 'Dec 28, 01:10 PM', type: 'Commission', recipient: 'Platform', amount: '₹240', status: 'completed' },
    { id: 'TXN-007', date: 'Dec 27, 11:00 AM', type: 'Payout', recipient: 'Suresh Kumar', amount: '₹3,100', status: 'completed' },
    { id: 'TXN-008', date: 'Dec 26, 09:15 AM', type: 'Payout', recipient: 'Vikram Singh', amount: '₹1,500', status: 'completed' },
    { id: 'TXN-009', date: 'Dec 26, 08:30 AM', type: 'Commission', recipient: 'Platform', amount: '₹150', status: 'completed' },
    { id: 'TXN-010', date: 'Dec 25, 05:45 PM', type: 'Payout', recipient: 'Rohan Gupta', amount: '₹2,100', status: 'pending' },
];

export default function AdminFinancialsPage() {
    const [chartPeriod, setChartPeriod] = useState('weekly');
    const [selectedStat, setSelectedStat] = useState<string | null>(null);
    const [showAllTransactions, setShowAllTransactions] = useState(false);
    const [transactionFilter, setTransactionFilter] = useState('all');
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

    // Calculate totals
    const totalRevenue = "₹8,45,230";
    const netProfit = "₹1,24,500";
    const pendingPayouts = "₹45,200";

    const getChartData = () => {
        switch (chartPeriod) {
            case 'today': return revenueDataToday;
            case 'monthly': return revenueDataMonthly;
            default: return revenueDataWeekly;
        }
    };

    const getFilteredTransactions = () => {
        if (transactionFilter === 'all') return mockTransactions;
        return mockTransactions.filter(t => t.status === transactionFilter);
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
            pending: 'bg-amber-50 text-amber-700 border-amber-100',
            failed: 'bg-red-50 text-red-700 border-red-100',
        };
        const icons: any = {
            completed: <CheckCircle2 className="w-3 h-3" />,
            pending: <Clock className="w-3 h-3" />,
            failed: <XCircle className="w-3 h-3" />,
        };

        return (
            <div className={`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-full border text-[11px] font-semibold capitalize w-28 shadow-sm ${styles[status]}`}>
                {icons[status]}
                {status}
            </div>
        );
    };

    const getTypeIcon = (type: string) => {
        // Ensure consistent sizing container
        const containerClasses = "w-10 h-10 flex items-center justify-center rounded-xl shrink-0";
        if (type === 'Payout') return <div className={`${containerClasses} bg-orange-100/50 text-orange-600`}><ArrowUpRight className="w-5 h-5" /></div>;
        if (type === 'Commission') return <div className={`${containerClasses} bg-blue-100/50 text-blue-600`}><TrendingUp className="w-5 h-5" /></div>;
        return <div className={`${containerClasses} bg-slate-100 text-slate-600`}><ArrowDownLeft className="w-5 h-5" /></div>;
    };

    // Modal Components
    const StatDetailModal = () => {
        if (!selectedStat) return null;

        const details: any = {
            'revenue': { title: 'Total Revenue Details', amount: totalRevenue, trend: '+12.5%', desc: 'Gross revenue generated from all completed trips this week.' },
            'profit': { title: 'Net Profit Details', amount: netProfit, trend: '+8.2%', desc: 'Platform earnings after deducting driver payouts and operational costs.' },
            'payouts': { title: 'Pending Payouts', amount: pendingPayouts, count: '42 requests', desc: 'Total amount currently requested by drivers for withdrawal.' }
        };

        const current = details[selectedStat];

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900 text-lg">{current.title}</h3>
                        <button onClick={() => setSelectedStat(null)} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="text-center py-6 bg-slate-50 rounded-xl mb-6 border border-slate-100">
                            <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wide">Current Balance</p>
                            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">{current.amount}</h2>
                            {current.trend && (
                                <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold border border-emerald-100">
                                    <TrendingUp className="w-3.5 h-3.5" />
                                    {current.trend} vs last week
                                </div>
                            )}
                            {current.count && (
                                <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-sm font-bold border border-amber-100">
                                    <Clock className="w-3.5 h-3.5" />
                                    {current.count}
                                </div>
                            )}
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                            {current.desc}
                        </p>
                        <button
                            onClick={() => setSelectedStat(null)}
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-lg shadow-blue-500/20"
                        >
                            Done
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const TransactionDetailModal = () => {
        if (!selectedTransaction) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-bold text-slate-900 text-lg">Transaction Details</h3>
                        <button onClick={() => setSelectedTransaction(null)} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col items-center mb-8">
                            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                                {selectedTransaction.type === 'Payout' ?
                                    <ArrowUpRight className="w-8 h-8 text-orange-500" /> :
                                    <ArrowDownLeft className="w-8 h-8 text-emerald-500" />
                                }
                            </div>
                            <h2 className={`text-3xl font-bold tracking-tight mb-2 ${selectedTransaction.type === 'Payout' ? 'text-slate-900' : 'text-emerald-600'}`}>
                                {selectedTransaction.type === 'Payout' ? '-' : '+'}{selectedTransaction.amount}
                            </h2>
                            {getStatusBadge(selectedTransaction.status)}
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between py-3 border-b border-slate-100">
                                <span className="text-slate-500 text-sm">Transaction ID</span>
                                <span className="text-slate-900 text-sm font-mono font-medium">{selectedTransaction.id}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100">
                                <span className="text-slate-500 text-sm">Recipient</span>
                                <span className="text-slate-900 text-sm font-medium">{selectedTransaction.recipient}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100">
                                <span className="text-slate-500 text-sm">Date & Time</span>
                                <span className="text-slate-900 text-sm font-medium">{selectedTransaction.date}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100">
                                <span className="text-slate-500 text-sm">Type</span>
                                <span className="text-slate-900 text-sm font-medium">{selectedTransaction.type}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100">
                                <span className="text-slate-500 text-sm">Payment Method</span>
                                <span className="text-slate-900 text-sm font-medium">Bank Transfer •••• 4242</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button
                                onClick={() => setSelectedTransaction(null)}
                                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors shadow-lg shadow-slate-900/10"
                            >
                                Close Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const AllTransactionsModal = () => {
        if (!showAllTransactions) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] m-4 flex flex-col animate-in zoom-in-95 duration-200">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
                        <div>
                            <h3 className="font-bold text-slate-900 text-xl">All Transactions</h3>
                            <p className="text-slate-500 text-sm">Full history of payouts, commissions, and refunds.</p>
                        </div>
                        <button onClick={() => setShowAllTransactions(false)} className="p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-0">
                        <table className="min-w-full text-left">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold sticky top-0 z-10">
                                <tr>
                                    <th className="px-6 py-4">Transaction ID</th>
                                    <th className="px-6 py-4">Type</th>
                                    <th className="px-6 py-4">Recipient</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Date & Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {mockTransactions.map((txn) => (
                                    <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 text-xs font-mono text-slate-500">{txn.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {txn.type === 'Payout' ? <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" /> : <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />}
                                                <span className="text-sm font-medium text-slate-700">{txn.type}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-900">
                                            <button
                                                onClick={() => setSelectedTransaction(txn)}
                                                className="font-semibold hover:text-blue-600 hover:underline transition-colors text-left"
                                            >
                                                {txn.recipient}
                                            </button>
                                        </td>
                                        <td className={`px-6 py-4 text-sm font-bold ${txn.type === 'Payout' ? 'text-slate-900' : 'text-emerald-600'}`}>
                                            {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(txn.status)}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm text-slate-500">{txn.date}</td>
                                    </tr>
                                ))}
                                {/* Mock duplicated rows to show scrolling */}
                                {mockTransactions.map((txn) => (
                                    <tr key={`${txn.id}-duplicate`} className="hover:bg-slate-50/50 transition-colors opacity-60">
                                        <td className="px-6 py-4 text-xs font-mono text-slate-500">{txn.id}-CPY</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {txn.type === 'Payout' ? <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" /> : <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />}
                                                <span className="text-sm font-medium text-slate-700">{txn.type}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-900">
                                            <button
                                                onClick={() => setSelectedTransaction(txn)}
                                                className="font-semibold hover:text-blue-600 hover:underline transition-colors text-left"
                                            >
                                                {txn.recipient}
                                            </button>
                                        </td>
                                        <td className={`px-6 py-4 text-sm font-bold ${txn.type === 'Payout' ? 'text-slate-900' : 'text-emerald-600'}`}>
                                            {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(txn.status)}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm text-slate-500">{txn.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <AdminLayout>
            <StatDetailModal />
            <TransactionDetailModal />
            <AllTransactionsModal />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Financial Overview</h1>
                        <p className="text-slate-500 text-sm mt-1">Track revenue, monitor payouts, and analyze financial health.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => {
                                const csvContent = "data:text/csv;charset=utf-8,"
                                    + "Transaction ID,Type,Recipient,Amount,Status,Date\n"
                                    + mockTransactions.map(t => `${t.id},${t.type},${t.recipient},${t.amount},${t.status},"${t.date}"`).join("\n");
                                const encodedUri = encodeURI(csvContent);
                                const link = document.createElement("a");
                                link.setAttribute("href", encodedUri);
                                link.setAttribute("download", "financial_report.csv");
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                            }}
                            className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            Export Report
                        </button>
                    </div>
                </div>

                {/* Stats Grid - Clickable */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div
                        onClick={() => setSelectedStat('revenue')}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-blue-200 transition-all"
                    >
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 text-sm font-medium mb-1">Total Revenue</p>
                                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{totalRevenue}</h3>
                                <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2 bg-emerald-50 px-2 py-0.5 rounded-full w-fit group-hover:bg-emerald-100 transition-colors">
                                    <TrendingUp className="w-3 h-3" />
                                    +12.5% this week
                                </div>
                            </div>
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-100 transition-colors">
                                <Wallet className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none group-hover:from-blue-500/10 transition-all" />
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                    </div>

                    <div
                        onClick={() => setSelectedStat('profit')}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-emerald-200 transition-all"
                    >
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 text-sm font-medium mb-1">Net Profit</p>
                                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{netProfit}</h3>
                                <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold mt-2 bg-emerald-50 px-2 py-0.5 rounded-full w-fit group-hover:bg-emerald-100 transition-colors">
                                    <TrendingUp className="w-3 h-3" />
                                    +8.2% this week
                                </div>
                            </div>
                            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-100 transition-colors">
                                <IndianRupee className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                    </div>

                    <div
                        onClick={() => setSelectedStat('payouts')}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-amber-200 transition-all"
                    >
                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 text-sm font-medium mb-1">Pending Payouts</p>
                                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{pendingPayouts}</h3>
                                <div className="flex items-center gap-1 text-amber-600 text-xs font-medium mt-2 bg-amber-50 px-2 py-0.5 rounded-full w-fit group-hover:bg-amber-100 transition-colors">
                                    42 requests pending
                                </div>
                            </div>
                            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-100 transition-colors">
                                <Clock className="w-6 h-6" />
                            </div>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Chart Section */}
                    <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-900 text-lg">Income Analytics</h3>
                            <div className="flex p-1 bg-slate-100 rounded-lg">
                                {['today', 'weekly', 'monthly'].map((period) => (
                                    <button
                                        key={period}
                                        onClick={() => setChartPeriod(period)}
                                        className={`px-4 py-1.5 text-xs font-semibold rounded-md capitalize transition-all ${chartPeriod === period
                                            ? 'bg-white text-blue-600 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                            }`}
                                    >
                                        {period}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={getChartData()} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorPayouts" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                        tickFormatter={(value) => `₹${value >= 1000 ? (value / 1000) + 'k' : value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                                        formatter={(value: number) => [`₹${value}`, '']}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#2563eb"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorRevenue)"
                                        name="Total Revenue"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="payouts"
                                        stroke="#4f46e5"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorPayouts)"
                                        name="Driver Payouts"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Right Recent Transactions Section */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center relative z-20">
                            <h3 className="font-bold text-slate-900 text-lg">Recent Transactions</h3>
                            <div className="relative">
                                <button
                                    onClick={() => setShowFilterMenu(!showFilterMenu)}
                                    className={`p-2 rounded-lg transition-colors ${transactionFilter !== 'all' ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:bg-slate-50'}`}
                                >
                                    <Filter className="w-4 h-4" />
                                </button>

                                {showFilterMenu && (
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-30 animate-in fade-in zoom-in-95 duration-200">
                                        {['all', 'completed', 'pending', 'failed'].map(status => (
                                            <button
                                                key={status}
                                                onClick={() => {
                                                    setTransactionFilter(status);
                                                    setShowFilterMenu(false);
                                                }}
                                                className={`w-full text-left px-4 py-2.5 text-sm capitalize flex items-center justify-between hover:bg-slate-50 transition-colors ${transactionFilter === status ? 'text-blue-600 font-medium' : 'text-slate-600'}`}
                                            >
                                                {status}
                                                {transactionFilter === status && <CheckCircle2 className="w-3.5 h-3.5" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto max-h-[400px] relative z-0">
                            {getFilteredTransactions().length > 0 ? (
                                getFilteredTransactions().slice(0, 5).map((txn, index) => (
                                    <div key={txn.id} className={`p-4 flex items-center justify-between hover:bg-slate-50 transition-colors ${index !== getFilteredTransactions().slice(0, 5).length - 1 ? 'border-b border-slate-50' : ''}`}>
                                        <div className="flex items-center gap-3">
                                            {getTypeIcon(txn.type)}
                                            <div>
                                                <button
                                                    onClick={() => setSelectedTransaction(txn)}
                                                    className="text-sm font-bold text-slate-900 hover:text-blue-600 hover:underline text-left transition-colors"
                                                >
                                                    {txn.recipient}
                                                </button>
                                                <p className="text-xs text-slate-500">{txn.type} • {txn.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-sm font-bold ${txn.type === 'Payout' ? 'text-slate-900' : 'text-emerald-600'}`}>
                                                {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                            </p>
                                            <div className="flex justify-end mt-1">
                                                {getStatusBadge(txn.status)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-slate-500 text-sm">
                                    No transactions found.
                                </div>
                            )}
                        </div>
                        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
                            <button
                                onClick={() => setShowAllTransactions(true)}
                                className="w-full py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-center gap-1"
                            >
                                View All Transactions
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </AdminLayout>
    );
}
