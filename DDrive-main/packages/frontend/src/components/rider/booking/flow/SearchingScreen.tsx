import React from 'react';
import { Button } from '@/components/ui/Button';
import { Search, MapPin, User, X } from 'lucide-react';

interface SearchingScreenProps {
    onCancel: () => void;
    onRetry?: () => void;
    isTimeout?: boolean;
}

export const SearchingScreen: React.FC<SearchingScreenProps> = ({ onCancel, onRetry, isTimeout = false }) => {
    if (isTimeout) {
        return (
            <div className="h-full flex flex-col bg-white dark:bg-slate-900 relative overflow-hidden animate-in fade-in duration-300 font-sans transition-colors duration-300">
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-24 h-24 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mb-6">
                        <X size={40} className="text-red-500 dark:text-red-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No Drivers Found</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xs">
                        All our professional drivers are currently busy. Please try again in a few moments.
                    </p>

                    <div className="w-full space-y-3">
                        <Button
                            onClick={onRetry}
                            className="w-full py-6 text-lg font-bold bg-[#2D4A53] hover:bg-[#1f353b] dark:bg-teal-600 dark:hover:bg-teal-700 text-white shadow-lg rounded-xl"
                        >
                            Retry Search
                        </Button>
                        <Button
                            variant="outline"
                            onClick={onCancel}
                            className="w-full py-6 text-slate-600 dark:text-slate-300 font-semibold rounded-xl border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-white dark:bg-slate-950 relative overflow-hidden font-sans transition-colors duration-300">
            {/* Background Map Effect (Dimmed) */}
            <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 opacity-50 z-0">
                {/* Simulated map grid or placeholder could go here if using image */}
            </div>

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
                {/* Radar Animation */}
                <div className="relative w-64 h-64 flex items-center justify-center mb-10">
                    <div className="absolute inset-0 border-[3px] border-[#5AB4A7]/20 dark:border-teal-500/20 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                    <div className="absolute inset-12 border-[3px] border-[#2D4A53]/10 dark:border-blue-500/10 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] delay-300"></div>
                    <div className="absolute inset-24 border-[3px] border-[#5AB4A7]/30 dark:border-teal-500/30 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] delay-700"></div>

                    {/* Pulsing Core */}
                    <div className="relative z-10 w-20 h-20 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-slate-50 dark:border-slate-800 animate-pulse">
                        <Search size={32} className="text-[#2D4A53] dark:text-teal-400" />
                    </div>

                    {/* Orbiting Driver Icons (Micro-interaction) */}
                    <div className="absolute inset-0 animate-[spin_8s_linear_infinite]">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4">
                            <div className="w-8 h-8 bg-slate-800 dark:bg-slate-700 rounded-full flex items-center justify-center shadow-lg transform rotate-[-90deg]">
                                <User size={14} className="text-white" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Searching for a Driver…</h2>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Finding the best available professional</p>
                </div>

                {/* Loading Bar */}
                <div className="w-48 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-12">
                    <div className="h-full bg-[#20B59A] dark:bg-teal-500 animate-[translateX_1.5s_ease-in-out_infinite] w-1/2 rounded-full"></div>
                </div>

                {/* Ghost/Skeleton Cards */}
                <div className="w-full max-w-sm space-y-3 opacity-60">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse"></div>
                                <div className="h-2 w-16 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 z-20">
                <Button
                    variant="outline"
                    onClick={() => {
                        if (navigator.vibrate) navigator.vibrate(50);
                        onCancel();
                    }}
                    className="w-full py-6 text-slate-600 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 hover:border-red-100 dark:hover:border-red-900/30 transition-all font-semibold rounded-xl bg-transparent border-slate-200 dark:border-slate-800"
                >
                    Cancel Search
                </Button>
            </div>
        </div>
    );
};
