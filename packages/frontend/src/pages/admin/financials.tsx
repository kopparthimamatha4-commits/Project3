import React, { useState, useEffect } from 'react';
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
    FileText,
    CreditCard,
    Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { adminService } from '../../services/admin.service';

// --- Mock Data ---
const MOCK_REVENUE_SOURCES = [
    { source: 'Ride Earnings', amount: '₹6,45,230', status: 'Settled', trend: '+12%' },
    { source: 'Commissions', amount: '₹1,54,800', status: 'Pending', trend: '+5%' },
    { source: 'Bonuses/Incentives', amount: '₹45,200', status: 'Processed', trend: '-2%' },
];

const MOCK_PAYOUTS = [
    { id: 'PO-9921', driver: 'Vikram Singh', amount: '₹4,500', status: 'pending', time: '2h ago' },
    { id: 'PO-9922', driver: 'Amit Patel', amount: '₹2,100', status: 'processing', time: '5h ago' },
    { id: 'PO-9920', driver: 'Rahul Sharma', amount: '₹8,450', status: 'failed', time: '1d ago' },
];

const mockTransactions = [
    { id: 'TXN-001', date: 'Today, 10:23 AM', type: 'Payout', recipient: 'James Wilson', amount: '₹1,240', status: 'pending', role: 'driver' },
    { id: 'TXN-002', date: 'Today, 09:45 AM', type: 'Commission', recipient: 'Platform', amount: '₹85', status: 'completed', role: 'platform' },
    { id: 'TXN-003', date: 'Yesterday, 06:30 PM', type: 'Payout', recipient: 'Rahul Sharma', amount: '₹2,450', status: 'completed', role: 'driver' },
    { id: 'TXN-004', date: 'Yesterday, 04:15 PM', type: 'Refund', recipient: 'Alice Johnson', amount: '₹120', status: 'failed', role: 'rider' },
    { id: 'TXN-005', date: 'Dec 28, 02:20 PM', type: 'Payout', recipient: 'Amit Patel', amount: '₹890', status: 'completed', role: 'driver' },
    { id: 'TXN-006', date: 'Dec 28, 01:10 PM', type: 'Commission', recipient: 'Platform', amount: '₹240', status: 'completed', role: 'platform' },
    { id: 'TXN-007', date: 'Dec 27, 11:00 AM', type: 'Payout', recipient: 'Suresh Kumar', amount: '₹3,100', status: 'completed', role: 'driver' },
    { id: 'TXN-008', date: 'Dec 26, 09:15 AM', type: 'Payout', recipient: 'Vikram Singh', amount: '₹1,500', status: 'completed', role: 'driver' },
    { id: 'TXN-009', date: 'Dec 26, 08:30 AM', type: 'Commission', recipient: 'Platform', amount: '₹150', status: 'completed', role: 'platform' },
    { id: 'TXN-010', date: 'Dec 25, 05:45 PM', type: 'Payout', recipient: 'Rohan Gupta', amount: '₹2,100', status: 'pending', role: 'driver' },
];

export default function AdminFinancialsPage() {
    const router = useRouter();
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalRevenue: 0,
        netProfit: 0,
        pendingPayouts: 0
    });

    useEffect(() => {
        const fetchFinancials = async () => {
            setLoading(true);
            try {
                // Fetch stats from dashboard stats which includes revenue
                const statsRes = await adminService.getDashboardStats();
                if (statsRes.success) {
                    setStats({
                        totalRevenue: statsRes.data.totalRevenue || 0,
                        netProfit: (statsRes.data.totalRevenue || 0) * 0.2, // 20% platform fee
                        pendingPayouts: 45200 // Could be another endpoint
                    });
                }

                const res = await adminService.getTransactions({
                    page: 1,
                    limit: 50
                });
                if (res.success && res.data.length > 0) {
                    const mappedTxns = res.data.map((t: any) => ({
                        id: t._id.substring(0, 8).toUpperCase(),
                        date: new Date(t.createdAt).toLocaleString(),
                        type: t.title || t.type,
                        recipient: t.userId?.name || 'Unknown',
                        amount: `₹${t.amount.toLocaleString()}`,
                        status: t.status,
                        role: t.userId?.role || 'rider'
                    }));
                    setTransactions(mappedTxns);
                } else {
                    setTransactions(mockTransactions);
                }
            } catch (err) {
                console.error('Fetch financials error:', err);
                setTransactions(mockTransactions);
            } finally {
                setLoading(false);
            }
        };

        fetchFinancials();
    }, []);

    const [selectedStat, setSelectedStat] = useState<string | null>(null);
    const [showAllTransactions, setShowAllTransactions] = useState(false);
    const [transactionFilter, setTransactionFilter] = useState('all');
    const [roleFilter, setRoleFilter] = useState<'all' | 'driver' | 'rider'>('all');
    const [payouts, setPayouts] = useState(MOCK_PAYOUTS); // Move to state
    const [selectedPayout, setSelectedPayout] = useState<any>(null); // State for selected payout
    const [processingAll, setProcessingAll] = useState(false); // State for process all action
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

    useEffect(() => {
        if (router.query.type) {
            setRoleFilter(router.query.type as any);
        }
    }, [router.query.type]);

    // Calculate totals
    const totalRevenue = `₹${stats.totalRevenue.toLocaleString()}`;
    const netProfitValue = `₹${stats.netProfit.toLocaleString()}`;
    const pendingPayoutsValue = `₹${stats.pendingPayouts.toLocaleString()}`;

    const getFilteredTransactions = () => {
        let filtered = transactions;
        if (transactionFilter !== 'all') {
            filtered = filtered.filter(t => t.status === transactionFilter);
        }
        if (roleFilter !== 'all') {
            filtered = filtered.filter(t => t.role === roleFilter || t.role === 'platform');
        }
        return filtered;
    };

    const getStatusBadge = (status: string) => {
        const styles: any = {
            completed: 'bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800',
            pending: 'bg-amber-50 dark:bg-amber-900 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-800',
            failed: 'bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800',
            processing: 'bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-800',
            settled: 'bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800',
        };
        const icons: any = {
            completed: <CheckCircle2 className="w-3 h-3" />,
            pending: <Clock className="w-3 h-3" />,
            failed: <XCircle className="w-3 h-3" />,
            processing: <Clock className="w-3 h-3 animate-pulse" />,
            settled: <CheckCircle2 className="w-3 h-3" />,
        };

        const key = status.toLowerCase();
        return (
            <div className={`flex items-center justify-center gap-2 px-2 py-1 rounded-full border text-[10px] font-semibold capitalize w-24 shadow-sm ${styles[key] || styles.pending}`}>
                {icons[key]}
                {status}
            </div>
        );
    };

    const getTypeIcon = (type: string) => {
        const containerClasses = "w-10 h-10 flex items-center justify-center rounded-xl shrink-0";
        if (type === 'Payout') return <div className={`${containerClasses} bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-900/30`}><ArrowUpRight className="w-5 h-5" /></div>;
        if (type === 'Commission') return <div className={`${containerClasses} bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30`}><TrendingUp className="w-5 h-5" /></div>;
        return <div className={`${containerClasses} bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700`}><ArrowDownLeft className="w-5 h-5" /></div>;
    };

    const StatDetailModal = () => {
        if (!selectedStat) return null;
        return null;
    };

    const TransactionDetailModal = () => {
        if (!selectedTransaction) return null;
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 animate-in fade-in duration-200">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Transaction Details</h3>
                        <button onClick={() => setSelectedTransaction(null)} className="p-2 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex justify-between"><span className="text-slate-500">ID</span><span className="font-mono font-bold">{selectedTransaction.id}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Amount</span><span className="font-bold">{selectedTransaction.amount}</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Status</span>{getStatusBadge(selectedTransaction.status)}</div>
                    </div>
                </div>
            </div>
        );
    };

    const AllTransactionsModal = () => {
        if (!showAllTransactions) return null;
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 animate-in fade-in duration-200">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col m-4 animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900 dark:text-white text-xl">All Transactions</h3>
                        <button onClick={() => setShowAllTransactions(false)} className="p-2 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="flex-1 overflow-auto p-6">
                        <table className="min-w-full text-left">
                            <thead className="bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 font-bold">
                                <tr>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">Type</th>
                                    <th className="px-6 py-4">Recipient</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {getFilteredTransactions().map((txn) => (
                                    <tr key={txn.id}>
                                        <td className="px-6 py-4 font-mono text-xs text-slate-500">{txn.id}</td>
                                        <td className="px-6 py-4 text-sm">{txn.type}</td>
                                        <td className="px-6 py-4 text-sm font-bold">{txn.recipient}</td>
                                        <td className="px-6 py-4 text-sm font-bold">{txn.amount}</td>
                                        <td className="px-6 py-4">{getStatusBadge(txn.status)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    const PayoutDetailModal = () => {
        if (!selectedPayout) return null;
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 animate-in fade-in duration-200">
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md m-4 overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
                    <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Payout Details</h3>
                        <button onClick={() => setSelectedPayout(null)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg"><span className="text-slate-500 text-sm font-medium">Driver</span><span className="font-bold text-slate-900 dark:text-white">{selectedPayout.driver}</span></div>
                        <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg"><span className="text-slate-500 text-sm font-medium">Payout ID</span><span className="font-mono font-bold text-slate-900 dark:text-white text-sm">{selectedPayout.id}</span></div>
                        <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg"><span className="text-slate-500 text-sm font-medium">Amount</span><span className="font-bold text-slate-900 dark:text-white text-lg">{selectedPayout.amount}</span></div>
                        <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg"><span className="text-slate-500 text-sm font-medium">Status</span>{getStatusBadge(selectedPayout.status)}</div>

                        {selectedPayout.status === 'pending' && (
                            <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                                <button
                                    onClick={() => {
                                        setPayouts(prev => prev.map(p => p.id === selectedPayout.id ? { ...p, status: 'failed' } : p));
                                        setSelectedPayout(null);
                                    }}
                                    className="flex-1 py-2.5 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => {
                                        setPayouts(prev => prev.map(p => p.id === selectedPayout.id ? { ...p, status: 'processing' } : p));
                                        setSelectedPayout(null);
                                    }}
                                    className="flex-1 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
                                >
                                    Approve Payout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const handleProcessAll = () => {
        setProcessingAll(true);
        setTimeout(() => {
            setPayouts(prev => prev.map(p => p.status === 'pending' ? { ...p, status: 'processing' } : p));
            setProcessingAll(false);
        }, 1500);
    };

    return (
        <AdminLayout>
            <TransactionDetailModal />
            <PayoutDetailModal />
            <AllTransactionsModal />

            <div className="space-y-6 pb-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
                            {roleFilter === 'driver' ? 'Driver Financials' : roleFilter === 'rider' ? 'Rider Transactions' : 'Financial Overview'}
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage payouts, track revenue sources, and handle transactions.</p>
                    </div>
                </div>

                {/* KPI Cards (Money Theme - Green/Teal) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: 'Total Revenue', value: totalRevenue, icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
                        { title: 'Net Profit', value: netProfitValue, icon: IndianRupee, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100' },
                        { title: 'Pending Payouts', value: pendingPayoutsValue, icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
                    ].map((stat, idx) => (
                        <div key={idx} className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border ${stat.border} dark:border-slate-800 shadow-sm flex items-center gap-4`}>
                            <div className={`flex items-center justify-center shrink-0 ${stat.color} dark:bg-transparent`}>
                                <stat.icon className="w-8 h-8" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{stat.title}</p>
                                <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-0.5">{stat.value}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Control Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Column (2/3): Controls */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Payout Control Panel */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <Wallet className="w-4 h-4 text-indigo-500" /> Payout Board
                                    </h3>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleProcessAll}
                                        disabled={processingAll || !payouts.some(p => p.status === 'pending')}
                                        className="text-xs font-bold px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                                    >
                                        {processingAll ? <Clock className="w-3 h-3 animate-spin" /> : null}
                                        {processingAll ? 'Processing...' : 'Process All'}
                                    </button>
                                </div>
                            </div>
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {payouts.map((po) => (
                                    <div key={po.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-600 dark:text-slate-400">
                                                {po.driver.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 dark:text-white text-sm">{po.driver}</p>
                                                <p className="text-[10px] text-slate-500 font-mono">{po.id} • {po.time}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-slate-900 dark:text-white">{po.amount}</span>
                                            {getStatusBadge(po.status)}
                                            <button
                                                onClick={() => setSelectedPayout(po)}
                                                className="text-xs text-indigo-600 font-bold hover:underline bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors"
                                            >
                                                Review
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Revenue Breakdown Table */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                            <div className="p-5 border-b border-slate-100 dark:border-slate-800">
                                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <CreditCard className="w-4 h-4 text-emerald-500" /> Revenue Breakdown
                                </h3>
                            </div>
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 dark:bg-slate-800 text-[10px] text-slate-500 font-bold">
                                    <tr>
                                        <th className="px-6 py-3">Source</th>
                                        <th className="px-6 py-3">Amount</th>
                                        <th className="px-6 py-3">Status</th>
                                        <th className="px-6 py-3 text-right">Trend</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                                    {MOCK_REVENUE_SOURCES.map((src, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{src.source}</td>
                                            <td className="px-6 py-4 font-bold">{src.amount}</td>
                                            <td className="px-6 py-4">{getStatusBadge(src.status)}</td>
                                            <td className={`px-6 py-4 text-right font-bold ${src.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                                                {src.trend}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </div>

                    {/* Right Column (1/3): Quick Actions & Recents */}
                    <div className="space-y-6">

                        {/* Quick Finance Actions */}
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl shadow-lg p-5 text-white">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <IndianRupee className="w-5 h-5" /> Quick Actions
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                <button className="bg-white/10 hover:bg-white/20 border border-white/20 p-3 rounded-xl text-xs font-bold transition-all text-left flex flex-col gap-2">
                                    <Download className="w-5 h-5 mb-1" /> Export GST Report
                                </button>
                                <button className="bg-white/10 hover:bg-white/20 border border-white/20 p-3 rounded-xl text-xs font-bold transition-all text-left flex flex-col gap-2">
                                    <Briefcase className="w-5 h-5 mb-1" /> Process Refunds
                                </button>
                                <button className="bg-white/10 hover:bg-white/20 border border-white/20 p-3 rounded-xl text-xs font-bold transition-all text-left flex flex-col gap-2">
                                    <Clock className="w-5 h-5 mb-1" /> Payout Drivers
                                </button>
                                <button className="bg-white/10 hover:bg-white/20 border border-white/20 p-3 rounded-xl text-xs font-bold transition-all text-left flex flex-col gap-2">
                                    <FileText className="w-5 h-5 mb-1" /> Tax Filings
                                </button>
                            </div>
                        </div>

                        {/* Recent Transactions (Simplified) */}
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                <h3 className="font-bold text-slate-900 dark:text-white">Recent Txns</h3>
                                <button onClick={() => setShowAllTransactions(true)} className="text-xs font-bold text-blue-600 hover:underline">View All</button>
                            </div>
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {getFilteredTransactions().slice(0, 4).map((txn) => (
                                    <div key={txn.id} className="p-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer" onClick={() => setSelectedTransaction(txn)}>
                                        <div className="flex items-center gap-3">
                                            {getTypeIcon(txn.type)}
                                            <div className="min-w-0">
                                                <p className="font-bold text-slate-900 dark:text-white text-xs truncate max-w-[100px]">{txn.recipient}</p>
                                                <p className="text-[10px] text-slate-500">{txn.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-xs font-bold ${txn.type === 'Payout' ? 'text-slate-900 dark:text-white' : 'text-emerald-600'}`}>
                                                {txn.type === 'Payout' ? '-' : '+'}{txn.amount}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
