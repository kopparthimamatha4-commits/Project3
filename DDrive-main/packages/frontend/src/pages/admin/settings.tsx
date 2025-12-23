
import React from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout';
import { Save } from 'lucide-react';

export default function AdminSettingsPage() {
    return (
        <AdminLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
                    <p className="text-slate-500 text-sm mt-1">Configure platform parameters and admin preferences.</p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6 max-w-2xl">
                    <form className="space-y-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Platform Fees</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Commission Rate (%)</label>
                                    <input type="number" className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm" defaultValue="15" />
                                    <p className="text-xs text-slate-500 mt-1">Percentage taken from each ride.</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900 mb-4">Payout Settings</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Minimum Withdrawal Amount (₹)</label>
                                    <input type="number" className="w-full rounded-lg border-slate-300 border px-3 py-2 text-sm" defaultValue="500" />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                            <button type="button" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-800 transition-colors">
                                <Save className="w-4 h-4" />
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
