import React, { useState } from 'react';
import { DriverLayout } from '@/components/driver/layout/DriverLayout';
import { Button } from '@/components/ui/Button';
import { Calendar, Clock, Plus, Trash2, AlertCircle } from 'lucide-react';

const SHIFTS_DATA = [
    { id: 1, day: "Monday", start: "08:00 AM", end: "04:00 PM", active: true },
    { id: 2, day: "Wednesday", start: "10:00 AM", end: "06:00 PM", active: true },
    { id: 3, day: "Friday", start: "09:00 AM", end: "05:00 PM", active: false },
];

export default function DriverShifts() {
    const [shifts, setShifts] = useState(SHIFTS_DATA);

    // Helper to toggle active status
    const toggleShift = (id: number) => {
        setShifts(shifts.map(s => s.id === id ? { ...s, active: !s.active } : s));
    };

    return (
        <>
            <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-950">
                <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-6">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Shift Scheduler</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                                Plan your working hours to get priority on rides.
                            </p>
                        </div>
                        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20">
                            <Plus size={18} className="mr-2" /> Add Shift
                        </Button>
                    </div>

                    {/* Availability Rules Card */}
                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-5 rounded-2xl flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                            <Clock size={20} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-blue-900 dark:text-blue-300">Why Schedule Shifts?</h3>
                            <p className="text-xs text-blue-700 dark:text-blue-400 mt-1 leading-relaxed">
                                Drivers with scheduled shifts get <strong>1.2x priority</strong> on ride allocation and guaranteed bonuses during peak hours.
                            </p>
                        </div>
                    </div>

                    {/* Shift List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {shifts.map((shift) => (
                            <div key={shift.id} className={`p-5 rounded-2xl border transition-all ${shift.active ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 shadow-sm' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 opacity-60'}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className={shift.active ? "text-slate-900 dark:text-white" : "text-slate-400"} />
                                        <span className="font-bold text-slate-900 dark:text-white">{shift.day}</span>
                                    </div>
                                    <div
                                        onClick={() => toggleShift(shift.id)}
                                        className={`w-10 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${shift.active ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                                    >
                                        <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform ${shift.active ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                    </div>
                                </div>

                                <div className="space-y-1 mb-4">
                                    <p className="text-2xl font-black text-slate-900 dark:text-white">{shift.start}</p>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">to</p>
                                    <p className="text-2xl font-black text-slate-900 dark:text-white">{shift.end}</p>
                                </div>

                                <div className="flex justify-end border-t border-slate-50 dark:border-slate-800/50 pt-3">
                                    <button className="text-xs text-red-500 font-bold flex items-center hover:bg-red-50 dark:hover:bg-red-900/20 px-2 py-1 rounded">
                                        <Trash2 size={12} className="mr-1" /> Remove
                                    </button>
                                </div>
                            </div>
                        ))}

                        {/* Empty State / Add New Placeholder */}
                        <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col items-center justify-center text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all cursor-pointer min-h-[200px]">
                            <Plus size={32} className="mb-2 opacity-50" />
                            <span className="text-sm font-bold">Add Another Shift</span>
                        </div>
                    </div>

                    {/* Automation Settings for Fatigue Management */}
                    <div className="mt-8">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Availability Rules</h3>
                        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 flex items-center justify-center shrink-0">
                                    <AlertCircle size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Auto-Offline Mode</h4>
                                        <div className="w-10 h-6 bg-emerald-500 rounded-full flex items-center p-1 justify-end"><div className="w-4 h-4 bg-white rounded-full"></div></div>
                                    </div>
                                    <p className="text-xs text-slate-500">Automatically go offline after <strong>10 hours</strong> of driving to prevent fatigue.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

DriverShifts.getLayout = function getLayout(page: React.ReactElement) {
    return <DriverLayout>{page}</DriverLayout>;
};
