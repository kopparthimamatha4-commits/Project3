import React from 'react';
import { Share2, X, Copy, MessageCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ShareModuleProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ShareModule: React.FC<ShareModuleProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute inset-0 z-[60] flex flex-col items-center justify-end pointer-events-none animate-in fade-in duration-300">
            <div className="w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl pointer-events-auto border-t border-slate-100 dark:border-slate-800 animate-in slide-in-from-bottom duration-300">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Share2 size={20} />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Share Trip Details</h2>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                            <X size={20} className="text-slate-400" />
                        </button>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-6">
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-500/30 group-hover:scale-105 transition-transform">
                                <MessageCircle size={24} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">WhatsApp</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
                                <MessageCircle size={24} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Messenger</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-14 h-14 rounded-full bg-slate-800 dark:bg-slate-700 flex items-center justify-center text-white shadow-lg shadow-slate-800/30 group-hover:scale-105 transition-transform">
                                <Mail size={24} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Email</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 group">
                            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">
                                <Copy size={24} />
                            </div>
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Copy Link</span>
                        </button>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-between">
                        <div className="truncate text-sm text-slate-500 dark:text-slate-400 mr-4">
                            https://ddrive.app/share/trip/TRP-29384
                        </div>
                        <button className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">
                            Copy
                        </button>
                    </div>
                </div>
            </div>
            {/* Backdrop for closing */}
            <div className="absolute inset-0 z-[-1]" onClick={onClose}></div>
        </div>
    );
};
