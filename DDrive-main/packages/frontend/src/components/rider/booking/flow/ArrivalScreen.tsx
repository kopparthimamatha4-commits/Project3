import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Phone, MessageSquare, Shield, Share2, Navigation, Clock } from 'lucide-react';
import { Driver } from '../BookingPanel';

interface ArrivalScreenProps {
    status: 'assigned' | 'arriving' | 'arrived';
    driver: Driver;
    eta: string;
    otp: string;
    onCancel: () => void;
    onCall: () => void;
    onChat: () => void;
}

export const ArrivalScreen: React.FC<ArrivalScreenProps> = ({ status, driver, eta, otp, onCancel, onCall, onChat }) => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in fade-in duration-500 font-sans transition-colors duration-300">

            {/* Main Content */}
            <div className="flex-1 p-6 flex flex-col justify-end">
                {/* Driver Confirmation Card - Soft Confirmation */}
                <div className="bg-white dark:bg-slate-900 w-full rounded-3xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800 p-6 pb-8 animate-in slide-in-from-bottom-10 duration-500 ease-out-quart">
                    {/* Header Status */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${status === 'arrived' ? 'bg-[#20B59A] dark:bg-teal-600' : 'bg-[#1A3A86] dark:bg-blue-600'}`}>
                            {status === 'arrived' ? <Navigation size={20} /> : <Clock size={20} />}
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                                {status === 'arrived' ? 'Driver Arrived' : 'Driver on the way'}
                            </p>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                {status === 'arrived' ? 'Meet at pickup point' : `${eta} away`}
                            </h3>
                        </div>
                    </div>

                    {/* OTP Display (Only when arrived) */}
                    {status === 'arrived' && (
                        <div className="mb-6 animate-in zoom-in duration-300">
                            <div className="bg-[#F0F4F5] dark:bg-slate-800 p-6 rounded-2xl text-center border-2 border-dashed border-[#5AB4A7]/30 dark:border-teal-500/30">
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">Start Boarding Code</p>
                                <div className="flex justify-center gap-2 font-mono text-4xl font-black text-[#2D4A53] dark:text-teal-400">
                                    {otp.split('').map((digit, i) => (
                                        <span key={i} className="animate-in fade-in slide-in-from-bottom-2 duration-300 fill-mode-forwards" style={{ animationDelay: `${i * 100}ms` }}>
                                            {digit}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-xs text-slate-400 mt-2">Share this code with {driver.name}</p>
                            </div>
                        </div>
                    )}

                    {/* Driver Row */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="relative">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-100 dark:border-slate-700">
                                {/* @ts-ignore */}
                                <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                            </div>
                            {status === 'arrived' && (
                                <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 animate-bounce"></div>
                            )}
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{driver.vehicleModel} • <span className="font-semibold text-slate-700 dark:text-slate-300">{driver.vehicleNumber}</span></p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={onChat} className="w-10 h-10 bg-slate-50 dark:bg-slate-800 hover:bg-[#F0F4F5] dark:hover:bg-slate-700 text-[#2D4A53] dark:text-teal-400 rounded-full flex items-center justify-center transition-colors">
                                <MessageSquare size={20} />
                            </button>
                            <button onClick={onCall} className="w-10 h-10 bg-slate-50 dark:bg-slate-800 hover:bg-[#F0F4F5] dark:hover:bg-slate-700 text-[#2D4A53] dark:text-teal-400 rounded-full flex items-center justify-center transition-colors">
                                <Phone size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Action Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <button className="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm">
                            <Share2 size={16} /> Share Trip
                        </button>
                        <button className="flex items-center justify-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm">
                            <Shield size={16} /> Safety
                        </button>
                    </div>

                    <button onClick={onCancel} className="w-full py-3 text-slate-400 font-medium text-sm hover:text-red-500 transition-colors">
                        Cancel Ride
                    </button>
                </div>
            </div>
        </div>
    );
};


