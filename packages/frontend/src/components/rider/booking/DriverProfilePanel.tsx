import React, { useState } from 'react';
import { FaPhone, FaComment, FaTimes, FaShieldAlt, FaStar, FaCar } from 'react-icons/fa';

interface DriverProfilePanelProps {
    driver: {
        name: string;
        rating: number;
        carModel: string;
        plateNumber: string;
        phoneNumber: string;
        type: string;
        image: string;
    };
    otp: string;
    onCancel: () => void;
    onMessage: () => void;
    onCall: () => void;
}

export const DriverProfilePanel: React.FC<DriverProfilePanelProps> = ({
    driver,
    otp,
    onCancel,
    onMessage,
    onCall
}) => {
    return (
        <div className="w-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
            {/* Header / Status */}
            <div className="bg-slate-900 dark:bg-slate-800 p-4 text-white flex justify-between items-center">
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">Driver on the way</h2>
                    <p className="text-xs text-slate-400">Arriving in 4 mins</p>
                </div>
                <div className="bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    <span className="text-xs font-bold font-mono tracking-widest">{otp}</span>
                </div>
            </div>

            <div className="p-5">
                {/* Driver Info */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                        <img
                            src={driver.image}
                            alt={driver.name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-md"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-white dark:bg-slate-800 p-1 rounded-full shadow-sm">
                            <FaShieldAlt className="text-blue-500 text-xs" />
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-xs font-bold text-slate-700 dark:text-slate-300">
                                <FaStar className="text-yellow-400 text-[10px]" /> {driver.rating}
                            </span>
                            <span>•</span>
                            <span>{driver.carModel}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-2">
                            <span className="text-xs font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-400 uppercase">
                                {driver.plateNumber}
                            </span>
                            <span className="text-[10px] uppercase font-bold text-slate-400 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded">
                                {driver.type}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                    <button
                        onClick={onMessage}
                        className="col-span-1 flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                        <FaComment size={18} />
                        <span className="text-[10px] font-bold">Message</span>
                    </button>
                    <button
                        onClick={onCall}
                        className="col-span-1 flex flex-col items-center justify-center gap-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                    >
                        <FaPhone size={18} />
                        <span className="text-[10px] font-bold">Call</span>
                    </button>

                    {/* Placeholder for future features or just spacer */}
                    <div className="col-span-2 bg-slate-50 dark:bg-slate-800 rounded-xl p-3 flex items-center justify-between px-4">
                        <div className="text-xs text-slate-400 font-medium">OTP Code</div>
                        <div className="text-xl font-bold text-slate-900 dark:text-white font-mono tracking-widest">{otp}</div>
                    </div>
                </div>

                {/* Cancel Button */}
                <button
                    onClick={onCancel}
                    className="w-full py-4 rounded-xl border-2 border-slate-100 dark:border-slate-800 text-slate-500 hover:text-red-500 hover:border-red-100 dark:hover:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/10 font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                    <FaTimes />
                    Cancel Ride
                </button>
            </div>
        </div>
    );
};
