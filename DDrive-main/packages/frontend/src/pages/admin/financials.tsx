
import React from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { Wallet, ArrowDownLeft, ArrowUpRight, DollarSign, Download } from 'lucide-react';

export default function AdminFinancialsPage() {
    return (
        <AdminLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Financial Overview</h1>
                    <p className="text-slate-500 text-sm mt-1">Track revenue, payouts, and platform commissions.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Total Revenue</p>
                            <h3 className="text-2xl font-bold text-slate-900">₹8,45,230</h3>
                        </div>
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                            <Wallet className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Pending Payouts</p>
                            <h3 className="text-2xl font-bold text-slate-900">₹45,200</h3>
                        </div>
                        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                            <ClockIcon className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Net Profit</p>
                            <h3 className="text-2xl font-bold text-slate-900">₹1,24,500</h3>
                        </div>
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </div>
                </div>

                {/* Transactions Table Placeholder */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">Recent Transactions</h3>
                        <button className="text-sm text-blue-600 flex items-center gap-1 hover:underline">
                            <Download className="w-4 h-4" /> Export
                        </button>
                    </div>
                    <div className="p-8 text-center text-slate-500 text-sm">
                        Transaction history will appear here.
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

const ClockIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
);
