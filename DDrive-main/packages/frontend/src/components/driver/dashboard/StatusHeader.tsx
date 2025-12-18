import React from 'react';
import { Power, Clock } from 'lucide-react';

interface StatusHeaderProps {
    status: string;
    earnings: number;
    isQueueModeOn: boolean;
    onToggleQueueMode: () => void;
    onGoOffline: () => void;
    onGoOnline: () => void;
}

export const StatusHeader: React.FC<StatusHeaderProps> = ({
    status,
    earnings,
    isQueueModeOn,
    onToggleQueueMode,
    onGoOffline,
    onGoOnline
}) => {
    const isOnline = status !== 'offline';

    return (
        <div className="absolute top-0 left-0 right-0 z-10 p-4">
            <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg rounded-2xl p-4 flex items-center justify-between border border-slate-100 dark:border-slate-800 transition-all duration-300">
                {/* Status Indicator */}
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                        {isOnline && <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-500 animate-ping opacity-75"></div>}
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-sm font-black text-slate-900 dark:text-white capitalize tracking-wide leading-none">
                            {status.replace('_', ' ')}
                        </h2>
                        <span className="text-[10px] font-bold text-slate-400 mt-0.5">
                            {isOnline ? 'Receiving Requests' : 'Not Visible'}
                        </span>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3">
                    {/* Queue Mode Button */}
                    {isOnline && (
                        <button
                            onClick={onToggleQueueMode}
                            className={`p-2.5 rounded-xl transition-all active:scale-95 ${isQueueModeOn
                                ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 shadow-inner'
                                : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                            title="Queue Mode"
                        >
                            <Clock size={20} strokeWidth={2.5} />
                        </button>
                    )}

                    {/* Earnings Pill */}
                    <div className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl flex items-center gap-2 border border-slate-100 dark:border-slate-700 shadow-sm">
                        <span className="text-emerald-600 dark:text-emerald-500 font-bold text-xs bg-emerald-100 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded-md">₹</span>
                        <span className="text-sm font-black text-slate-900 dark:text-white">{earnings}</span>
                    </div>

                    {/* Power Button */}
                    <button
                        onClick={isOnline ? onGoOffline : onGoOnline}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg active:scale-95 ${!isOnline
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-white text-red-500 border-2 border-red-50 hover:bg-red-50 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-700'
                            }`}
                    >
                        <Power size={18} strokeWidth={3} />
                    </button>
                </div>
            </div>
        </div>
    );
};
