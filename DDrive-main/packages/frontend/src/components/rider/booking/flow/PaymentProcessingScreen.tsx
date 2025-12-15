
import React from 'react';
import { Loader2, Lock } from 'lucide-react';

export const PaymentProcessingScreen: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-300 font-sans">
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="relative w-20 h-20 mb-6">
                    <div className="absolute inset-0 border-4 border-slate-100 dark:border-slate-800 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-[#2D4A53] dark:border-teal-500 rounded-full border-t-transparent animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Lock size={20} className="text-slate-400 dark:text-slate-500" />
                    </div>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Processing Payment</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs animate-pulse">
                    Please do not close the app...
                </p>
            </div>
        </div>
    );
};
