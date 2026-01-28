import React from 'react';
import { StatusTag } from '@/components/ui/status';

export default function StatusTagDemo() {
    return (
        <div className="min-h-screen bg-slate-50 p-10 flex flex-col gap-8 items-center">
            <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Status Tags Design System</h1>

                <div className="space-y-8">

                    {/* Variants */}
                    <div>
                        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Variants</h2>
                        <div className="flex flex-wrap gap-4">
                            <StatusTag variant="success" label="Completed" />
                            <StatusTag variant="warning" label="Pending" />
                            <StatusTag variant="error" label="Cancelled" />
                            <StatusTag variant="info" label="In Progress" />
                        </div>
                    </div>

                    {/* Context: Table Row */}
                    <div>
                        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Table Context</h2>
                        <div className="border border-slate-200 rounded-xl overflow-hidden">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-900">#TR-8832</td>
                                        <td className="px-6 py-4"><StatusTag variant="success" label="Arrived" /></td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-900">#TR-8833</td>
                                        <td className="px-6 py-4"><StatusTag variant="warning" label="Searching" /></td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-900">#TR-8834</td>
                                        <td className="px-6 py-4"><StatusTag variant="error" label="Failed" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
