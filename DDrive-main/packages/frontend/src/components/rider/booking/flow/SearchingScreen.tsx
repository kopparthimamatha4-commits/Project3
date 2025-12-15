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
                    <div className="w-16 h-16 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mb-4">
                        <X size={24} className="text-red-500 dark:text-red-400" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No Drivers Found</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-xs">
                        All our professional drivers are busy.
                    </p>

                    <div className="w-full space-y-2">
                        <Button
                            onClick={onRetry}
                            className="w-full py-4 text-base font-bold bg-[#2D4A53] hover:bg-[#1f353b] dark:bg-teal-600 dark:hover:bg-teal-700 text-white shadow-md rounded-lg"
                        >
                            Retry Search
                        </Button>
                        <Button
                            variant="outline"
                            onClick={onCancel}
                            className="w-full py-4 text-sm text-slate-600 dark:text-slate-300 font-semibold rounded-lg border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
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
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6">
                {/* Radar Animation - Compact */}
                <div className="relative w-48 h-48 flex items-center justify-center mb-8">
                    <div className="absolute inset-0 border-[2px] border-[#5AB4A7]/20 dark:border-teal-500/20 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                    <div className="absolute inset-10 border-[2px] border-[#2D4A53]/10 dark:border-blue-500/10 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] delay-300"></div>

                    {/* Pulsing Core */}
                    <div className="relative z-10 w-16 h-16 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-50 dark:border-slate-800 animate-pulse">
                        <Search size={24} className="text-[#2D4A53] dark:text-teal-400" />
                    </div>
                </div>

                <div className="text-center mb-6">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1 tracking-tight">Finding your ride...</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Connecting with nearby drivers</p>
                </div>

                {/* Minimal Loading Bar */}
                <div className="w-40 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#20B59A] dark:bg-teal-500 animate-[translateX_1.5s_ease-in-out_infinite] w-1/3 rounded-full"></div>
                </div>
            </div>

            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 z-20">
                <Button
                    variant="outline"
                    onClick={() => {
                        if (navigator.vibrate) navigator.vibrate(50);
                        onCancel();
                    }}
                    className="w-full py-4 text-xs text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-transparent transition-all font-semibold rounded-lg bg-transparent border-0"
                >
                    Cancel Search
                </Button>
            </div>
        </div>
    );
};
