import React, { useState } from 'react';
import { useRouter } from 'next/router';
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
    MoreVertical,
    FileText
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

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
    const router = useRouter();
    const [chartPeriod, setChartPeriod] = useState('weekly');
    const [chartType, setChartType] = useState<'area' | 'pie'>('area');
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

    const getPieData = () => {
        const data = getChartData();
        const totalRevenue = data.reduce((acc, curr) => acc + (curr.revenue || 0), 0);
        const totalPayouts = data.reduce((acc, curr) => acc + (curr.payouts || 0), 0);
        return [
            { name: 'Revenue', value: totalRevenue, color: '#3b82f6' },
            { name: 'Payouts', value: totalPayouts, color: '#6366f1' },
            { name: 'Net Profit', value: totalRevenue - totalPayouts, color: '#10b981' } // Added Net Profit for better pie visualization
        ];
    };

    const getFilteredTransactions = () => {
        if (transactionFilter === 'all') return mockTransactions;
        return mockTransactions.filter(t => t.status === transactionFilter);
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            completed: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800',
            pending: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800',
            failed: 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800',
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
        if (type === 'Payout') return <div className={`${containerClasses} bg-orange-100/50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-900/30`}><ArrowUpRight className="w-5 h-5" /></div>;
        if (type === 'Commission') return <div className={`${containerClasses} bg-blue-100/50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30`}><TrendingUp className="w-5 h-5" /></div>;
        return <div className={`${containerClasses} bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700`}><ArrowDownLeft className="w-5 h-5" /></div>;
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
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900">
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">{current.title}</h3>
                        <button onClick={() => setSelectedStat(null)} className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900">
                        <div className="text-center py-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl mb-6 border border-slate-100 dark:border-slate-700">
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">Current Balance</p>
                            <h2 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{current.amount}</h2>
                            {current.trend && (
                                <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-bold border border-emerald-100 dark:border-emerald-800">
                                    <TrendingUp className="w-3.5 h-3.5" />
                                    {current.trend} vs last week
                                </div>
                            )}
                            {current.count && (
                                <div className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-sm font-bold border border-amber-100 dark:border-amber-800">
                                    <Clock className="w-3.5 h-3.5" />
                                    {current.count}
                                </div>
                            )}
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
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
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Transaction Details</h3>
                        <button onClick={() => setSelectedTransaction(null)} className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-900">
                        <div className="flex flex-col items-center mb-8">
                            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                                {selectedTransaction.type === 'Payout' ?
                                    <ArrowUpRight className="w-8 h-8 text-orange-500" /> :
                                    <ArrowDownLeft className="w-8 h-8 text-emerald-500" />
                                }
                            </div>
                            <h2 className={`text-3xl font-bold tracking-tight mb-2 ${selectedTransaction.type === 'Payout' ? 'text-slate-900 dark:text-white' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                {selectedTransaction.type === 'Payout' ? '-' : '+'}{selectedTransaction.amount}
                            </h2>
                            {getStatusBadge(selectedTransaction.status)}
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                                <span className="text-slate-500 dark:text-slate-400 text-sm">Transaction ID</span>
                                <span className="text-slate-900 dark:text-white text-sm font-mono font-medium">{selectedTransaction.id}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                                <span className="text-slate-500 dark:text-slate-400 text-sm">Recipient</span>
                                <span className="text-slate-900 dark:text-white text-sm font-medium">{selectedTransaction.recipient}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                                <span className="text-slate-500 dark:text-slate-400 text-sm">Date & Time</span>
                                <span className="text-slate-900 dark:text-white text-sm font-medium">{selectedTransaction.date}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                                <span className="text-slate-500 dark:text-slate-400 text-sm">Type</span>
                                <span className="text-slate-900 dark:text-white text-sm font-medium">{selectedTransaction.type}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b border-slate-100 dark:border-slate-800">
                                <span className="text-slate-500 dark:text-slate-400 text-sm">Payment Method</span>
                                <span className="text-slate-900 dark:text-white text-sm font-medium">Bank Transfer •••• 4242</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button
                                onClick={() => setSelectedTransaction(null)}
                                className="w-full py-2.5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-medium rounded-xl transition-colors shadow-lg shadow-slate-900/10"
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
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] m-4 flex flex-col animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0 bg-white dark:bg-slate-900 rounded-t-2xl">
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-xl">All Transactions</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Full history of payouts, commissions, and refunds.</p>
                        </div>
                        <button onClick={() => setShowAllTransactions(false)} className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] bg-white dark:bg-slate-900">
                        <table className="min-w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold sticky top-0 z-10">
                                <tr>
                                    <th className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50">Transaction ID</th>
                                    <th className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50">Type</th>
                                    <th className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50">Recipient</th>
                                    <th className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50">Amount</th>
                                    <th className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50">Status</th>
                                    <th className="px-6 py-4 text-right bg-slate-50 dark:bg-slate-800/50">Date & Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {mockTransactions.map((txn) => (
                                    <tr key={txn.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 text-xs font-mono text-slate-500 dark:text-slate-400">{txn.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {txn.type === 'Payout' ? <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" /> : <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />}
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{txn.type}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    const ids: any = {
                                                        'James Wilson': 'DRV-001',
                                                        'Rahul Sharma': 'DRV-002',
                                                        'Amit Patel': 'DRV-003',
                                                        'Suresh Kumar': 'DRV-005',
                                                        'Rohan Gupta': 'DRV-008'
                                                    };
                                                    const id = ids[txn.recipient];
                                                    if (id) {
                                                        router.push(`/admin/driver/${id}`);
                                                    } else if (txn.recipient !== 'Platform') {
                                                        setSelectedTransaction(txn);
                                                    } else {
                                                        setSelectedTransaction(txn);
                                                    }
                                                }}
                                                className={`font-semibold text-left transition-colors ${['James Wilson', 'Rahul Sharma', 'Amit Patel', 'Suresh Kumar', 'Rohan Gupta'].includes(txn.recipient) ? 'hover:text-blue-600 dark:hover:text-blue-400 hover:underline cursor-pointer' : 'text-slate-900 dark:text-white cursor-default'}`}
                                            >
                                                {txn.recipient}
                                            </button>
                                        </td>
                                        <td className={`px-6 py-4 text-sm font-bold ${txn.type === 'Payout' ? 'text-slate-900 dark:text-white' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                            {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(txn.status)}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm text-slate-500 dark:text-slate-400">{txn.date}</td>
                                    </tr>
                                ))}
                                {/* Mock duplicated rows to show scrolling */}
                                {mockTransactions.map((txn) => (
                                    <tr key={`${txn.id}-duplicate`} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors opacity-60">
                                        <td className="px-6 py-4 text-xs font-mono text-slate-500 dark:text-slate-400">{txn.id}-CPY</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {txn.type === 'Payout' ? <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" /> : <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-500" />}
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{txn.type}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    const ids: any = {
                                                        'James Wilson': 'DRV-001',
                                                        'Rahul Sharma': 'DRV-002',
                                                        'Amit Patel': 'DRV-003',
                                                        'Suresh Kumar': 'DRV-005',
                                                        'Rohan Gupta': 'DRV-008'
                                                    };
                                                    const id = ids[txn.recipient];
                                                    if (id) router.push(`/admin/driver/${id}`);
                                                }}
                                                className={`font-semibold text-left transition-colors ${['James Wilson', 'Rahul Sharma', 'Amit Patel', 'Suresh Kumar', 'Rohan Gupta'].includes(txn.recipient) ? 'hover:text-blue-600 dark:hover:text-blue-400 hover:underline cursor-pointer' : 'text-slate-900 dark:text-white cursor-default'}`}
                                            >
                                                {txn.recipient}
                                            </button>
                                        </td>
                                        <td className={`px-6 py-4 text-sm font-bold ${txn.type === 'Payout' ? 'text-slate-900 dark:text-white' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                            {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(txn.status)}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm text-slate-500 dark:text-slate-400">{txn.date}</td>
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
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Financial Overview</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track revenue, monitor payouts, and analyze financial health.</p>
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

                {/* Stats Grid - Minimal & Cool */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div
                        onClick={() => setSelectedStat('revenue')}
                        className="relative overflow-hidden bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer transition-colors hover:border-slate-300 dark:hover:border-slate-700 group"
                    >
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/10 rounded-bl-[80px] transition-transform duration-500 group-hover:scale-110"></div>

                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Total Revenue</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{totalRevenue}</h3>
                                <div className="inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium border border-emerald-100 dark:border-emerald-800 shadow-lg shadow-emerald-100/50 dark:shadow-none">
                                    <TrendingUp className="w-3 h-3" />
                                    <span>+12.5% this week</span>
                                </div>
                            </div>
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl border border-blue-100 dark:border-blue-800">
                                <Wallet className="w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <div
                        onClick={() => setSelectedStat('profit')}
                        className="relative overflow-hidden bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer transition-colors hover:border-slate-300 dark:hover:border-slate-700 group"
                    >
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 dark:bg-teal-900/10 rounded-bl-[80px] transition-transform duration-500 group-hover:scale-110"></div>

                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Net Profit</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{netProfit}</h3>
                                <div className="inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium border border-emerald-100 dark:border-emerald-800 shadow-lg shadow-emerald-100/50 dark:shadow-none">
                                    <TrendingUp className="w-3 h-3" />
                                    <span>+8.2% this week</span>
                                </div>
                            </div>
                            <div className="p-3 bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded-xl border border-teal-100 dark:border-teal-800">
                                <IndianRupee className="w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <div
                        onClick={() => setSelectedStat('payouts')}
                        className="relative overflow-hidden bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer transition-colors hover:border-slate-300 dark:hover:border-slate-700 group"
                    >
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 dark:bg-indigo-900/10 rounded-bl-[80px] transition-transform duration-500 group-hover:scale-110"></div>

                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Pending Payouts</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{pendingPayouts}</h3>
                                <div className="inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-xs font-medium border border-indigo-100 dark:border-indigo-800 shadow-lg shadow-indigo-100/50 dark:shadow-none">
                                    <Clock className="w-3 h-3" />
                                    <span>42 requests pending</span>
                                </div>
                            </div>
                            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl border border-indigo-100 dark:border-indigo-800">
                                <FileText className="w-6 h-6" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Chart Section */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 overflow-hidden">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Income Analytics</h3>
                            <div className="flex p-1 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl">
                                {['today', 'weekly', 'monthly'].map((period) => (
                                    <button
                                        key={period}
                                        onClick={() => setChartPeriod(period)}
                                        className={`relative px-4 py-1.5 text-xs font-bold rounded-lg capitalize transition-all z-10 ${chartPeriod === period
                                            ? 'text-blue-600 dark:text-blue-400'
                                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                            }`}
                                    >
                                        {chartPeriod === period && (
                                            <motion.div
                                                layoutId="periodTab"
                                                className="absolute inset-0 bg-white dark:bg-slate-700 shadow-sm rounded-lg -z-10"
                                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            />
                                        )}
                                        {period}
                                    </button>
                                ))}
                                <div className="w-px bg-slate-200 dark:bg-slate-700 mx-1 my-1.5"></div>
                                <button
                                    onClick={() => setChartType(chartType === 'area' ? 'pie' : 'area')}
                                    className={`relative px-4 py-1.5 text-xs font-bold rounded-lg capitalize transition-all z-10 ${chartType === 'pie'
                                        ? 'text-blue-600 dark:text-blue-400'
                                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                                        }`}
                                >
                                    {chartType === 'pie' && (
                                        <motion.div
                                            layoutId="periodTab" // Sharing layoutId might be fun, or use a separate one if we want distinct highlights
                                            className="absolute inset-0 bg-white dark:bg-slate-700 shadow-sm rounded-lg -z-10"
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        />
                                    )}
                                    Chart
                                </button>
                            </div>
                        </div>
                        <div className="h-[320px] w-full relative">
                            <AnimatePresence mode='wait'>
                                {chartType === 'area' ? (
                                    <motion.div
                                        key="area"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        className="h-full w-full absolute inset-0"
                                        style={{ width: '100%', height: '100%' }}
                                    >
                                        <ResponsiveContainer width="99%" height="100%">
                                            <AreaChart data={getChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                    </linearGradient>
                                                    <linearGradient id="colorPayouts" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2e384e" strokeOpacity={0.1} />
                                                <XAxis
                                                    dataKey="name"
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                                                    dy={10}
                                                />
                                                <YAxis
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                                                    tickFormatter={(value) => `₹${value >= 1000 ? (value / 1000) + 'k' : value}`}
                                                />
                                                <Tooltip
                                                    content={({ active, payload, label }) => {
                                                        if (active && payload && payload.length) {
                                                            return (
                                                                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700 min-w-[120px]">
                                                                    <p className="text-slate-900 dark:text-white font-bold mb-2 text-sm">{label}</p>
                                                                    <div className="space-y-1.5">
                                                                        {payload.map((entry: any, index: number) => (
                                                                            <div key={index} className="flex items-center gap-2">
                                                                                <div
                                                                                    className="w-1.5 h-1.5 rounded-full"
                                                                                    style={{ backgroundColor: entry.color }}
                                                                                />
                                                                                <span className={`text-xs font-bold ${index === 0 ? 'text-blue-600 dark:text-blue-400' : 'text-indigo-600 dark:text-indigo-400'}`}>
                                                                                    : ₹{entry.value}
                                                                                </span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            );
                                                        }
                                                        return null;
                                                    }}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="revenue"
                                                    stroke="#3b82f6"
                                                    strokeWidth={2}
                                                    fillOpacity={1}
                                                    fill="url(#colorRevenue)"
                                                    name="Total Revenue"
                                                    activeDot={{ r: 4, strokeWidth: 0, fill: '#3b82f6' }}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="payouts"
                                                    stroke="#6366f1"
                                                    strokeWidth={2}
                                                    fillOpacity={1}
                                                    fill="url(#colorPayouts)"
                                                    name="Driver Payouts"
                                                    activeDot={{ r: 4, strokeWidth: 0, fill: '#6366f1' }}
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="pie"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        className="h-full w-full absolute inset-0 flex items-center justify-center"
                                        style={{ width: '100%', height: '100%' }}
                                    >
                                        <ResponsiveContainer width="99%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={getPieData()}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={80}
                                                    outerRadius={110}
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    {getPieData().map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip
                                                    content={({ active, payload }) => {
                                                        if (active && payload && payload.length) {
                                                            const data = payload[0].payload;
                                                            return (
                                                                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700">
                                                                    <div className="flex items-center gap-2">
                                                                        <div
                                                                            className="w-2 h-2 rounded-full"
                                                                            style={{ backgroundColor: data.color }}
                                                                        />
                                                                        <span className="text-sm font-bold text-slate-800 dark:text-white">{data.name}:</span>
                                                                        <span className="text-sm font-bold text-slate-600 dark:text-slate-400">₹{data.value.toLocaleString()}</span>
                                                                    </div>
                                                                </div>
                                                            );
                                                        }
                                                        return null;
                                                    }}
                                                />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        {/* Center Stats */}
                                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Total</p>
                                            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                                                ₹{(getPieData()[0].value).toLocaleString()}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Right Recent Transactions Section */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center relative z-20">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Recent Transactions</h3>
                            <div className="relative">
                                <button
                                    onClick={() => setShowFilterMenu(!showFilterMenu)}
                                    className={`p-2 rounded-lg transition-colors ${transactionFilter !== 'all' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                                >
                                    <Filter className="w-4 h-4" />
                                </button>

                                {showFilterMenu && (
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-1 z-30 animate-in fade-in zoom-in-95 duration-200">
                                        {['all', 'completed', 'pending', 'failed'].map(status => (
                                            <button
                                                key={status}
                                                onClick={() => {
                                                    setTransactionFilter(status);
                                                    setShowFilterMenu(false);
                                                }}
                                                className={`w-full text-left px-4 py-2.5 text-sm capitalize flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${transactionFilter === status ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-slate-600 dark:text-slate-300'}`}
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
                                    <div key={txn.id} className={`p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${index !== getFilteredTransactions().slice(0, 5).length - 1 ? 'border-b border-slate-50 dark:border-slate-800' : ''}`}>
                                        <div className="flex items-center gap-3">
                                            {getTypeIcon(txn.type)}
                                            <div>
                                                <button
                                                    onClick={() => setSelectedTransaction(txn)}
                                                    className="text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 hover:underline text-left transition-colors"
                                                >
                                                    {txn.recipient}
                                                </button>
                                                <p className="text-xs text-slate-500 dark:text-slate-500">{txn.type} • {txn.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-sm font-bold ${txn.type === 'Payout' ? 'text-slate-900 dark:text-white' : 'text-emerald-600 dark:text-emerald-400'}`}>
                                                {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                            </p>
                                            <div className="flex justify-end mt-1">
                                                {getStatusBadge(txn.status)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
                                    No transactions found.
                                </div>
                            )}
                        </div>
                        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                            <button
                                onClick={() => setShowAllTransactions(true)}
                                className="w-full py-2 text-sm text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors flex items-center justify-center gap-1"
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
