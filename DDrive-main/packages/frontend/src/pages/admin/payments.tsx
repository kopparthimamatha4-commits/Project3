import React, { useState } from 'react';
import Head from 'next/head';
import { DollarSign, ArrowUpRight, ArrowDownRight, Filter, Download, Search, AlertCircle, CheckCircle, Clock, ChevronDown, Check, X, CreditCard, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// --- Mock Data ---
const PAYOUTS = [
    { id: 'PAY-1001', driver: 'Rajesh Kumar', amount: 4250, status: 'Processing', date: '2025-12-12' },
    { id: 'PAY-1002', driver: 'Vikram Singh', amount: 1200, status: 'Completed', date: '2025-12-11' },
    { id: 'PAY-1003', driver: 'Anita Roy', amount: 8900, status: 'Completed', date: '2025-12-11' },
    { id: 'PAY-1004', driver: 'Suresh Raina', amount: 3400, status: 'Failed', date: '2025-12-10' },
    { id: 'PAY-1005', driver: 'Priya Sharma', amount: 5600, status: 'Processing', date: '2025-12-12' },
];

const REFUNDS = [
    { id: 'REF-2001', rider: 'Amit Patel', amount: 145, reason: 'Driver No-Show', status: 'Pending', date: '2025-12-12' },
    { id: 'REF-2002', rider: 'Neha Gupta', amount: 50, reason: 'Overcharged', status: 'Approved', date: '2025-12-11' },
];

export default function AdminPaymentsPage() {
    const [activeTab, setActiveTab] = useState<'payouts' | 'refunds'>('payouts');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [chartTimeframe, setChartTimeframe] = useState('This Week');

    const toggleSort = () => setSortOrder((prev: 'asc' | 'desc') => prev === 'asc' ? 'desc' : 'asc');

    // handlers
    const handlePay = (id: string, amount: number) => {
        alert(`Processing payout of ₹${amount} for ID: ${id}`);
    };

    const handleHold = (id: string) => {
        alert(`Holding payout for ID: ${id}`);
    };

    const handleApproveRefund = (id: string) => {
        alert(`Approving refund for ID: ${id}`);
    };

    const handleDeclineRefund = (id: string) => {
        alert(`Declining refund for ID: ${id}`);
    };

    const handleProcessAll = () => {
        alert("Processing all eligible payouts...");
    };


    // Filter and Sort Logic
    const currentData = activeTab === 'payouts' ? PAYOUTS : REFUNDS;

    const filteredData = currentData.filter((item: any) => {
        const query = searchQuery.toLowerCase();
        const name = 'driver' in item ? item.driver : item.rider;
        const matchesSearch = (
            item.id.toLowerCase().includes(query) ||
            name.toLowerCase().includes(query) ||
            item.status.toLowerCase().includes(query)
        );
        const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const sortedData = [...filteredData].sort((a: any, b: any) => {
        if (sortOrder === 'asc') {
            return new Date(a.date).getTime() - new Date(b.date).getTime();
        } else {
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
    });

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <Head>
                <title>Payments | Admin Dashboard</title>
            </Head>

            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Payments & Revenue</h1>
                        <p className="text-slate-500 mt-1">Manage earnings, payouts, and driver transactions</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-[#1A3A86] px-4 py-2.5 rounded-xl border border-blue-900 shadow-sm">
                            <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">Next Payout:</span>
                            <span className="text-sm font-bold text-white">Today, 5:00 PM</span>
                        </div>
                        <Button
                            onClick={handleProcessAll}
                            className="bg-[#1A3A86] text-white hover:bg-[#152e6b] shadow-md px-6 flex items-center gap-2"
                        >
                            <Banknote size={16} />
                            Process Payouts
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                <DollarSign size={24} strokeWidth={2.5} />
                            </div>
                            <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                                <ArrowUpRight size={14} className="mr-1" /> +12.5%
                            </span>
                        </div>
                        <h3 className="text-slate-500 font-medium text-sm">Total Revenue</h3>
                        <p className="text-3xl font-black text-slate-900 mt-2">₹12,45,200</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                                <Clock size={24} strokeWidth={2.5} />
                            </div>
                            <span className="text-xs font-bold text-slate-400">5 Pending</span>
                        </div>
                        <h3 className="text-slate-500 font-medium text-sm">Pending Payouts</h3>
                        <p className="text-3xl font-black text-slate-900 mt-2">₹42,500</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                                <AlertCircle size={24} strokeWidth={2.5} />
                            </div>
                        </div>
                        <h3 className="text-slate-500 font-medium text-sm">Refund Requests</h3>
                        <p className="text-3xl font-black text-slate-900 mt-2">₹850</p>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left: Charts (Placeholder) */}
                    <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-slate-900">Revenue Analytics</h3>
                            <div className="relative">
                                <select
                                    className="appearance-none bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 rounded-lg pl-3 pr-8 py-2 hover:bg-slate-100 transition-colors focus:ring-0 cursor-pointer"
                                    value={chartTimeframe}
                                    onChange={(e) => setChartTimeframe(e.target.value)}
                                >
                                    <option>This Week</option>
                                    <option>This Month</option>
                                    <option>This Year</option>
                                </select>
                                <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                        <div className="h-64 w-full bg-slate-50 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-slate-200 relative overflow-hidden group">
                            <div className="absolute inset-0 opacity-10 flex items-end justify-between px-4 pb-0 space-x-2">
                                {[40, 60, 45, 70, 50, 80, 65, 90, 75, 55, 85, 95].map((h, i) => (
                                    <div key={i} className="w-full bg-blue-600 rounded-t-sm" style={{ height: `${h}%` }}></div>
                                ))}
                            </div>
                            <div className="z-10 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                                <span className="text-slate-500 font-medium text-sm">Revenue Data for {chartTimeframe}</span>
                            </div>
                        </div>
                    </div>

                    {/* Full Width Table Section */}
                    <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        {/* Table Tabs & Actions */}
                        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-6">
                                <button
                                    onClick={() => setActiveTab('payouts')}
                                    className={`text-sm font-bold pb-1 border-b-2 transition-colors ${activeTab === 'payouts' ? 'text-[#1A3A86] border-[#1A3A86]' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
                                >
                                    Driver Payouts
                                </button>
                                <button
                                    onClick={() => setActiveTab('refunds')}
                                    className={`text-sm font-bold pb-1 border-b-2 transition-colors ${activeTab === 'refunds' ? 'text-[#1A3A86] border-[#1A3A86]' : 'text-slate-500 border-transparent hover:text-slate-700'}`}
                                >
                                    Refund Requests
                                </button>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="appearance-none pl-3 pr-8 py-2 bg-slate-50 rounded-lg text-sm border-none focus:ring-2 focus:ring-blue-100 font-medium text-slate-600 cursor-pointer hover:bg-slate-100 transition-colors"
                                    >
                                        <option value="All">All Status</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Completed">Completed</option>
                                        <option value="Failed">Failed</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Approved">Approved</option>
                                    </select>
                                    <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                                <div className="relative">
                                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-9 pr-4 py-2 bg-slate-50 rounded-lg text-sm border-none focus:ring-2 focus:ring-blue-100 placeholder-slate-400 w-64 transition-all"
                                    />
                                </div>
                                <button
                                    onClick={toggleSort}
                                    className={`p-2 rounded-lg transition-colors border ${sortOrder === 'asc' ? 'bg-blue-50 text-blue-600 border-blue-200' : 'text-slate-500 hover:bg-slate-50 border-slate-200'}`}
                                >
                                    <Filter size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Transaction ID</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{activeTab === 'payouts' ? 'Driver' : 'Rider'}</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sortedData.length > 0 ? (
                                        sortedData.map((item: any) => {
                                            const name = 'driver' in item ? item.driver : item.rider;
                                            const isPayouts = activeTab === 'payouts';

                                            // Action Buttons Logic
                                            let actions = null;
                                            if (isPayouts && item.status === 'Processing') {
                                                actions = (
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => handleHold(item.id)}
                                                            className="px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                                                        >
                                                            Hold
                                                        </button>
                                                        <button
                                                            onClick={() => handlePay(item.id, item.amount)}
                                                            className="px-3 py-1.5 text-xs font-bold text-white bg-[#1A3A86] hover:bg-[#152e6b] rounded-lg transition-colors flex items-center gap-1.5"
                                                        >
                                                            Pay
                                                        </button>
                                                    </div>
                                                );
                                            } else if (!isPayouts && item.status === 'Pending') {
                                                actions = (
                                                    <div className="flex justify-end gap-2">
                                                        <button
                                                            onClick={() => handleDeclineRefund(item.id)}
                                                            title="Decline"
                                                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                        >
                                                            <X size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleApproveRefund(item.id)}
                                                            title="Approve"
                                                            className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors"
                                                        >
                                                            <Check size={18} />
                                                        </button>
                                                    </div>
                                                );
                                            } else {
                                                actions = (
                                                    <button className="text-slate-400 hover:text-[#1A3A86] font-semibold text-sm transition-colors">
                                                        View Details
                                                    </button>
                                                );
                                            }


                                            return (
                                                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4 text-sm font-medium text-slate-900 font-mono">{item.id}</td>
                                                    <td className="px-6 py-4 text-sm text-slate-600">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 uppercase">
                                                                {name[0]}
                                                            </div>
                                                            <span className="font-medium text-slate-700">{name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-slate-500">{item.date}</td>
                                                    <td className="px-6 py-4 text-sm font-bold text-slate-900">₹{item.amount.toLocaleString()}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border
                                                            ${(item.status === 'Completed' || item.status === 'Approved') ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                                (item.status === 'Processing' || item.status === 'Pending') ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                                    'bg-red-50 text-red-700 border-red-100'}
                                                        `}>
                                                            <span className={`w-1.5 h-1.5 rounded-full
                                                                ${(item.status === 'Completed' || item.status === 'Approved') ? 'bg-emerald-500' :
                                                                    (item.status === 'Processing' || item.status === 'Pending') ? 'bg-blue-500' :
                                                                        'bg-red-500'}
                                                            `}></span>
                                                            {item.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        {actions}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                                                No transactions found matching your search.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-4 border-t border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <span className="text-xs text-slate-500 font-medium">Showing {sortedData.length} results</span>
                            <div className="flex gap-2">
                                <button className="px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-white hover:shadow-sm rounded-md border border-slate-200 transition-all disabled:opacity-50">Prev</button>
                                <button className="px-3 py-1.5 text-xs font-bold text-slate-500 hover:bg-white hover:shadow-sm rounded-md border border-slate-200 transition-all disabled:opacity-50">Next</button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
