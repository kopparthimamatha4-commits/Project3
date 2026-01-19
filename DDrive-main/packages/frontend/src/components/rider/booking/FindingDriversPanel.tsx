import React, { useEffect, useState } from 'react';
import { FaArrowRight, FaClock, FaArrowLeft, FaTimes } from 'react-icons/fa';
import { Loader2 } from 'lucide-react';

interface FindingDriversPanelProps {
    onBack: () => void;
    pickupLocation: string;
    dropoffLocation: string;
}

export const FindingDriversPanel: React.FC<FindingDriversPanelProps> = ({
    onBack,
    pickupLocation,
    dropoffLocation
}) => {
    // Simulated scanning progress
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) return 0;
                return prev + 2;
            });
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full relative bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4 overflow-hidden">
            {/* Header with Back Button on Right as requested */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Connecting...</h2>
                    <p className="text-xs text-slate-500"> finding nearby drivers</p>
                </div>
                <button
                    onClick={onBack}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-500 hover:text-red-500"
                >
                    <FaTimes size={14} />
                </button>
            </div>

            {/* Scanning Animation */}
            <div className="flex flex-col items-center justify-center py-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping"></div>
                    <div className="absolute inset-[-10px] bg-blue-500/10 rounded-full animate-pulse delay-75"></div>
                    <div className="relative w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                    </div>
                </div>
                <p className="mt-6 text-sm font-semibold text-slate-900 dark:text-white animate-pulse">
                    Scanning your area...
                </p>
            </div>

            {/* Route Summary */}
            <div className="mt-6 space-y-3 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-start gap-3">
                    <div className="mt-1 w-2 h-2 rounded-full bg-green-500 shrink-0 shadow-sm" />
                    <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Pick Up</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{pickupLocation}</p>
                    </div>
                </div>
                <div className="pl-[5px]">
                    <div className="w-0.5 h-4 bg-slate-200 dark:bg-slate-700" />
                </div>
                <div className="flex items-start gap-3">
                    <div className="mt-1 w-2 h-2 rounded-sm bg-red-500 shrink-0 shadow-sm" />
                    <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase font-bold text-slate-400">Drop Off</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{dropoffLocation}</p>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-500 transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

        </div>
    );
};
