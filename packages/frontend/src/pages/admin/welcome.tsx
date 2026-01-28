import React from 'react';
import { Shield, BarChart, Users, ArrowRight } from 'lucide-react';

export default function AdminWelcome() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
            <div className="max-w-3xl w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row">

                {/* Left Side - Visual */}
                <div className="bg-slate-900 dark:bg-slate-950 p-10 flex flex-col justify-center items-center text-center md:w-2/5">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-900/50">
                        <Shield className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-white text-xl font-bold mb-2">Admin Portal</h2>
                    <p className="text-slate-400 text-sm">Manage users, monitor rides, and configure platform settings.</p>
                </div>

                {/* Right Side - Content */}
                <div className="p-10 md:w-3/5 flex flex-col justify-center">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Welcome, Admin</h1>
                    <p className="text-slate-600 dark:text-slate-400 mb-8">Your dashboard is ready. Here is what you can do:</p>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white text-sm">User Management</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-xs">Approve drivers and manage riders.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                                <BarChart className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Analytics</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-xs">View real-time platform statistics.</p>
                            </div>
                        </div>
                    </div>

                    <button className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition-all flex items-center justify-center gap-2 w-full">
                        Go to Dashboard <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

            </div>
        </div>
    );
}
