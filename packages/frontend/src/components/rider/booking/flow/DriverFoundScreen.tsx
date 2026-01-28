import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { User, Star, MessageSquare, Phone, Info, Shield, Clock, MapPin, ChevronUp } from 'lucide-react';

interface Driver {
    id: string;
    name: string;
    rating: number;
    trips: number;
    image?: string;
    vehicle: {
        model: string;
        number: string;
        color: string;
    };
    phone: string;
    price?: number; // Add price
    vehicleModel?: string; // Add vehicleModel
    vehicleNumber?: string; // Add vehicleNumber
}

interface DriverFoundScreenProps {
    driver: Driver;
    eta: string;
    onConfirm: () => void;
    onChangeDriver: () => void;
    onChat: () => void;
    onCall: () => void;
}

export const DriverFoundScreen: React.FC<DriverFoundScreenProps> = ({ driver, eta, onConfirm, onChangeDriver, onChat, onCall }) => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 relative animate-in fade-in duration-500 font-sans transition-colors duration-300">
            {/* Main Content Area */}
            <div className="flex-1 p-4 flex flex-col justify-end">

                {/* Driver Confirmation Card - Minimal */}
                <div className="bg-white dark:bg-slate-900 w-full rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4">

                    {/* Driver Header */}
                    <div className="flex items-center gap-4 mb-4">
                        <div className="relative group shrink-0">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-50 dark:border-slate-800 shadow-sm">
                                {/* @ts-ignore */}
                                <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-0.5">
                                <Star size={8} className="fill-yellow-400 text-yellow-400" />
                                <span className="text-[10px] font-bold text-slate-900 dark:text-white">{driver.rating}</span>
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-0.5 truncate">{driver.name}</h3>
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                                <span className="px-1.5 py-0.5 bg-[#F0F4F5] dark:bg-slate-800 text-[#2D4A53] dark:text-teal-400 rounded text-[10px] font-bold uppercase tracking-wider">Pro</span>
                                <span>•</span>
                                <span>{driver.trips} Trips</span>
                            </div>
                        </div>
                        <div className="text-right shrink-0">
                            <p className="text-lg font-bold text-slate-900 dark:text-white">₹{driver.price}</p>
                            <p className="text-[10px] text-teal-600 dark:text-teal-400 font-bold">{eta}</p>
                        </div>
                    </div>

                    {/* Info Row - Compact */}
                    <div className="flex items-center gap-3 mb-4 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                        <div className="flex-1 flex items-center gap-2 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-500">
                                <MapPin size={14} />
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase">Vehicle</p>
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">{driver.vehicleModel} • {driver.vehicleNumber}</p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                        <Button
                            onClick={onConfirm}
                            className="w-full py-3 text-base font-bold bg-[#2D4A53] hover:bg-[#233b42] dark:bg-teal-600 dark:hover:bg-teal-700 text-white shadow-md rounded-lg transition-all"
                        >
                            Confirm Driver
                        </Button>

                        <div className="flex items-center justify-between px-1">
                            <button onClick={onChangeDriver} className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors">
                                Change
                            </button>
                            <div className="flex gap-2">
                                <button onClick={onChat} className="p-1.5 text-slate-400 hover:text-[#2D4A53] dark:hover:text-teal-400 hover:bg-[#F0F4F5] dark:hover:bg-slate-800 rounded-full transition-all">
                                    <MessageSquare size={16} />
                                </button>
                                <button onClick={onCall} className="p-1.5 text-slate-400 hover:text-[#2D4A53] dark:hover:text-teal-400 hover:bg-[#F0F4F5] dark:hover:bg-slate-800 rounded-full transition-all">
                                    <Phone size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
