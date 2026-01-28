import React from 'react';
import { Phone, X, MicOff, Volume2 } from 'lucide-react';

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
}

interface CallModuleProps {
    isOpen: boolean;
    onClose: () => void;
    driver: Driver;
}

export const CallModule: React.FC<CallModuleProps> = ({ isOpen, onClose, driver }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute inset-0 z-[60] flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white animate-in slide-in-from-bottom duration-300">
            <div className="flex-1 flex flex-col items-center justify-center pt-20">
                <div className="w-32 h-32 rounded-full border-4 border-slate-200 dark:border-slate-800 overflow-hidden mb-6 shadow-2xl shadow-slate-200 dark:shadow-black/50">
                    {/* @ts-ignore */}
                    <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                </div>
                <h2 className="text-3xl font-bold mb-2">{driver.name}</h2>
                <p className="text-emerald-600 dark:text-emerald-400 font-medium animate-pulse">Calling...</p>
            </div>

            <div className="pb-20 px-8">
                <div className="flex justify-center items-center gap-8">
                    <button className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-700 transition-all">
                        <Volume2 size={24} />
                    </button>
                    <button className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-slate-300 dark:hover:bg-slate-700 transition-all">
                        <MicOff size={24} />
                    </button>
                    <button
                        onClick={onClose}
                        className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition-all shadow-lg shadow-red-500/30 scale-110"
                    >
                        <Phone size={32} className="rotate-[135deg]" />
                    </button>
                </div>
            </div>

            <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                <X size={24} />
            </button>
        </div>
    );
};
