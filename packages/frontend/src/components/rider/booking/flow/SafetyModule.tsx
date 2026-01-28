import React from 'react';
import { AlertCircle, X, Shield, Phone, Share2, ChevronRight } from 'lucide-react';

interface SafetyModuleProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SafetyModule: React.FC<SafetyModuleProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute inset-0 z-[60] flex flex-col items-center justify-end pointer-events-none animate-in fade-in duration-300">
            <div className="w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl pointer-events-auto border-t border-slate-100 dark:border-slate-800 animate-in slide-in-from-bottom duration-300">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600 dark:text-red-400">
                                <Shield size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Safety Toolkit</h2>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                            <X size={20} className="text-slate-400" />
                        </button>
                    </div>

                    <div className="space-y-3 mb-6">
                        <button className="w-full flex items-center gap-4 p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors group text-left">
                            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center text-red-600 dark:text-red-400">
                                <AlertCircle size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white">Emergency Assist</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Call police or ambulance immediately</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-300 group-hover:text-red-500 transition-colors">
                                <ChevronRight size={16} />
                            </div>
                        </button>

                        <button className="w-full flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group text-left">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Share2 size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white">Share Ride Details</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Share live location with trusted contacts</p>
                            </div>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-600 dark:group-hover:text-slate-200 transaction-colors" />
                        </button>

                        <button className="w-full flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group text-left">
                            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                                <Phone size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-slate-900 dark:text-white">Safety Support</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">24/7 D-Drive Safety Hotline</p>
                            </div>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-600 dark:group-hover:text-slate-200 transaction-colors" />
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-xs text-slate-400 dark:text-slate-500">
                            Your safety is our top priority. All rides are tracked.
                        </p>
                    </div>
                </div>
            </div>
            {/* Backdrop for closing */}
            <div className="absolute inset-0 z-[-1]" onClick={onClose}></div>
        </div>
    );
};
