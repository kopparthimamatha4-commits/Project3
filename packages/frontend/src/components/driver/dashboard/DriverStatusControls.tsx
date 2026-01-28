import React, { useState, useEffect } from 'react';
import { Power, MapPin, Navigation, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react';

interface DriverStatusControlsProps {
    status: 'online' | 'offline' | 'searching' | 'request' | 'pickup_nav' | 'arrived_pickup' | 'otp_verification' | 'in_progress' | 'completed';
    isQueueModeOn: boolean;
    onToggleQueueMode: () => void;
    onGoOnline: () => void;
    onGoOffline: () => void;
    earnings: number;
}

export const DriverStatusControls: React.FC<DriverStatusControlsProps> = ({
    status,
    isQueueModeOn,
    onToggleQueueMode,
    onGoOnline,
    onGoOffline,
    earnings
}) => {

    const isOnline = status !== 'offline';

    return (
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 shadow-sm z-30 flex items-center justify-between">
            {/* Left: Status Toggle */}
            <div className="flex items-center gap-4">
                <button
                    onClick={isOnline ? onGoOffline : onGoOnline}
                    className={`
                        relative flex items-center gap-3 px-1.5 py-1.5 pr-5 rounded-full transition-all duration-300 border
                        ${isOnline
                            ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800'
                            : 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700'
                        }
                    `}
                >
                    <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-transform duration-300
                        ${isOnline
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-400 text-white'
                        }
                    `}>
                        <Power size={18} />
                    </div>
                    <div className="text-left">
                        <p className={`text-xs font-bold uppercase tracking-wider ${isOnline ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'}`}>
                            {isOnline ? 'You are Online' : 'You are Offline'}
                        </p>
                        <p className="text-[10px] font-semibold text-slate-400">
                            {isOnline ? 'Finding rides...' : 'Go online to start'}
                        </p>
                    </div>
                </button>
            </div>

            {/* Right: Earnings & Queue */}
            {isOnline && (
                <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Today's Earnings</p>
                        <p className="text-xl font-black text-slate-900 dark:text-white">₹{earnings}</p>
                    </div>

                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>

                    {/* Queue Toggle (Mock) */}
                    {/* 
                     <button onClick={onToggleQueueMode} className="flex flex-col items-center gap-1 group">
                         {isQueueModeOn ? <ToggleRight size={24} className="text-emerald-600" /> : <ToggleLeft size={24} className="text-slate-300" />}
                         <span className={`text-[9px] font-bold uppercase ${isQueueModeOn ? 'text-emerald-600' : 'text-slate-400'}`}>Auto Queue</span>
                     </button>
                     */}
                </div>
            )}
        </div>
    );
};
