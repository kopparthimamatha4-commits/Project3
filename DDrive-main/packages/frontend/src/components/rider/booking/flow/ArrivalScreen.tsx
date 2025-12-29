import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Phone, MessageSquare, Shield, Share2, Navigation, Clock } from 'lucide-react';
interface Driver {
    id: string;
    name: string;
    image?: string;
    vehicleModel: string;
    vehicleNumber: string;
    phone?: string;
    rating?: number;
}

interface ArrivalScreenProps {
    status: 'assigned' | 'arriving' | 'arrived';
    driver: Driver;
    eta: string;
    otp: string;
    onCancel: () => void;
    onCall: () => void;
    onChat: () => void;
    onShare: () => void;
    onSafety: () => void;
}

export const ArrivalScreen: React.FC<ArrivalScreenProps> = ({ status, driver, eta, otp, onCancel, onCall, onChat, onShare, onSafety }) => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-500 font-sans transition-colors duration-300">

            {/* Main Content */}
            <div className="flex-1 p-4 flex flex-col justify-end">
                {/* Driver Confirmation Card - Minimal */}
                <div className="bg-white dark:bg-slate-900 w-full rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4">
                    {/* Header Status */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${status === 'arrived' ? 'bg-[#20B59A] dark:bg-teal-600' : 'bg-[#1A3A86] dark:bg-blue-600'}`}>
                            {status === 'arrived' ? <Navigation size={16} /> : <Clock size={16} />}
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                                {status === 'arrived' ? 'Driver Arrived' : 'On the way'}
                            </p>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                {status === 'arrived' ? 'Meet at pickup' : `${eta}`}
                            </h3>
                        </div>
                    </div>

                    {/* OTP Display (Only when arrived) - Minimally Compact */}
                    {status === 'arrived' && (
                        <div className="mb-4 animate-in zoom-in duration-300">
                            <div className="bg-[#F0F4F5] dark:bg-slate-800 p-3 rounded-xl text-center border border-dashed border-[#5AB4A7]/30 dark:border-teal-500/30 flex items-center justify-between px-6">
                                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">OTP</span>
                                <div className="font-mono text-2xl font-black text-[#2D4A53] dark:text-teal-400 tracking-widest">
                                    {otp}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Driver Row - Compact */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="relative shrink-0">
                            <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-100 dark:border-slate-700">
                                {/* @ts-ignore */}
                                <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                            </div>
                            {status === 'arrived' && (
                                <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 animate-bounce"></div>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{driver.vehicleModel} • {driver.vehicleNumber}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                            <button onClick={onChat} className="w-8 h-8 bg-slate-50 dark:bg-slate-800 hover:bg-[#F0F4F5] dark:hover:bg-slate-700 text-[#2D4A53] dark:text-teal-400 rounded-full flex items-center justify-center transition-colors">
                                <MessageSquare size={16} />
                            </button>
                            <button onClick={onCall} className="w-8 h-8 bg-slate-50 dark:bg-slate-800 hover:bg-[#F0F4F5] dark:hover:bg-slate-700 text-[#2D4A53] dark:text-teal-400 rounded-full flex items-center justify-center transition-colors">
                                <Phone size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Action Grid - Minimal */}
                    <div className="grid grid-cols-2 gap-2 mb-2">
                        <button onClick={onShare} className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-xs">
                            <Share2 size={14} /> Share
                        </button>
                        <button onClick={onSafety} className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-xs">
                            <Shield size={14} /> Safety
                        </button>
                    </div>

                    <button onClick={onCancel} className="w-full py-2 text-slate-400 font-medium text-xs hover:text-red-500 transition-colors">
                        Cancel Ride
                    </button>
                </div>
            </div>
        </div>
    );
};


