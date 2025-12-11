import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { User, Star, MessageSquare, Phone, Info, Shield, Clock, MapPin, ChevronUp } from 'lucide-react';
import { Driver } from '../BookingPanel';

interface DriverFoundScreenProps {
    driver: Driver;
    eta: string;
    onConfirm: () => void;
    onChangeDriver: () => void;
}

export const DriverFoundScreen: React.FC<DriverFoundScreenProps> = ({ driver, eta, onConfirm, onChangeDriver }) => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-500 font-sans transition-colors duration-300">
            {/* Main Content Area */}
            <div className="flex-1 p-6 flex flex-col justify-end">

                {/* Driver Confirmation Card - Adapted for Sidebar */}
                <div className="bg-white dark:bg-slate-900 w-full rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 pb-8">
                    {/* Handle visual (optional, kept for style) */}
                    <div className="w-full flex justify-center mb-6">
                        <div className="w-12 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
                    </div>

                    {/* Driver Header */}
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                            <div className="relative group">
                                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-md transition-transform duration-300 hover:scale-105">
                                    {/* @ts-ignore */}
                                    <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-1">
                                    <Star size={10} className="fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs font-bold text-slate-900 dark:text-white">{driver.rating}</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{driver.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                                    <span className="px-2 py-0.5 bg-[#F0F4F5] dark:bg-slate-800 text-[#2D4A53] dark:text-teal-400 rounded text-xs font-bold uppercase tracking-wider">Pro</span>
                                    <span>•</span>
                                    <span>{driver.trips} Trips</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-bold text-slate-900 dark:text-white">₹{driver.price}</p>
                            <p className="text-xs text-slate-400 font-medium line-through">₹{Math.round(driver.price * 1.2)}</p>
                        </div>
                    </div>

                    {/* Info Cards */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 flex flex-col gap-1">
                            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Vehicle</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{driver.vehicleModel}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{driver.vehicleNumber}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 flex flex-col gap-1">
                            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Arrival</p>
                            <p className="text-sm font-bold text-[#20B59A] dark:text-teal-400">{eta}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Fast pickup</p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <Button
                            onClick={onConfirm}
                            className="w-full py-6 text-lg font-bold bg-[#2D4A53] hover:bg-[#233b42] dark:bg-teal-600 dark:hover:bg-teal-700 text-white shadow-lg shadow-slate-900/20 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Confirm Driver
                        </Button>

                        <div className="flex items-center justify-between px-2">
                            <button onClick={onChangeDriver} className="text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors">
                                Change Driver
                            </button>
                            <div className="flex gap-4">
                                <button className="p-2 text-slate-400 hover:text-[#2D4A53] dark:hover:text-teal-400 hover:bg-[#F0F4F5] dark:hover:bg-slate-800 rounded-full transition-all">
                                    <MessageSquare size={20} />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-[#2D4A53] dark:hover:text-teal-400 hover:bg-[#F0F4F5] dark:hover:bg-slate-800 rounded-full transition-all">
                                    <Phone size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
