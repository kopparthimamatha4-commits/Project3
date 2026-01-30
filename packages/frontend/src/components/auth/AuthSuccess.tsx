import React from 'react';
import { Check } from 'lucide-react';

interface AuthSuccessProps {
    message: string;
    subMessage?: string;
}

export const AuthSuccess: React.FC<AuthSuccessProps> = ({ message, subMessage }) => {
    return (
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center animate-in fade-in zoom-in duration-500 fill-mode-forwards">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-100 relative">
                <div className="absolute inset-0 rounded-full border-2 border-green-100 animate-ping opacity-20 duration-1000"></div>
                <div className="w-16 h-16 bg-gradient-to-tr from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-inner relative z-10 transform transition-transform duration-500 hover:scale-105">
                    <Check size={32} className="text-white stroke-[3] animate-in zoom-in duration-300 delay-150" />
                </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">{message}</h2>
            {subMessage && (
                <p className="text-slate-500 font-medium text-sm animate-in fade-in slide-in-from-bottom-2 duration-700 delay-200">
                    {subMessage}
                </p>
            )}
            <div className="mt-8 w-64 max-w-full">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mx-auto shadow-inner">
                    <div className="h-full bg-emerald-500 rounded-full w-full animate-pulse origin-left"></div>
                </div>
            </div>
        </div>
    );
};
