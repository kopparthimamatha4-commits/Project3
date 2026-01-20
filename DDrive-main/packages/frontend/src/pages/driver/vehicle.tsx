import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Button } from '@/components/ui/Button';
import { Car, Wrench, Calendar, ChevronRight } from 'lucide-react';

export default function VehicleDetails() {
    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                <div className="max-w-3xl mx-auto p-4 lg:p-8 space-y-6">
                    {/* Header */}
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Vehicle Details</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                            Manage your registered vehicle information.
                        </p>
                    </div>

                    {/* Main Vehicle Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col md:flex-row items-start gap-6 shadow-sm relative overflow-hidden group">
                        {/* Decorative Blobs */}
                        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors"></div>
                        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-colors"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-start gap-6 w-full">
                            <div className="w-full md:w-1/3 aspect-video bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                                <Car size={48} />
                            </div>
                            <div className="flex-1 w-full">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h2 className="text-xl font-black text-slate-900 dark:text-white">Toyota Etios (Sedan)</h2>
                                        <p className="text-sm font-bold text-slate-500">AP09 CZ 1234</p>
                                    </div>
                                    <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Active</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                                    <div>
                                        <p className="text-xs text-slate-400 font-bold uppercase">Color</p>
                                        <p className="font-bold text-slate-700 dark:text-slate-300">Silver</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 font-bold uppercase">Fuel Type</p>
                                        <p className="font-bold text-slate-700 dark:text-slate-300">Diesel</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 font-bold uppercase">Registration Date</p>
                                        <p className="font-bold text-slate-700 dark:text-slate-300">24 Aug 2018</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Maintenance / Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                            <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl flex items-center justify-center">
                                <Wrench size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Last Service</p>
                                <p className="text-xs text-slate-500">2 months ago</p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                            <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 text-purple-600 rounded-xl flex items-center justify-center">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Next Inspection</p>
                                <p className="text-xs text-slate-500">Due in 14 days</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

VehicleDetails.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
