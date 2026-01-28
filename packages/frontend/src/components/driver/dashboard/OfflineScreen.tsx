import React from 'react';
import { Car, Power } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface OfflineScreenProps {
    onGoOnline: () => void;
}

export const OfflineScreen: React.FC<OfflineScreenProps> = ({ onGoOnline }) => {
    return (
        <div className="absolute inset-0 z-20 bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
            <div className="w-24 h-24 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mb-6 shadow-inner relative">
                <Car size={48} className="text-slate-400" />
                <div className="absolute top-0 right-0 w-6 h-6 bg-red-500 rounded-full border-4 border-slate-50 dark:border-slate-950 animate-pulse"></div>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">You are Offline</h1>
            <p className="text-slate-500 text-sm max-w-xs mb-8 leading-relaxed">
                Go online to start receiving ride requests in your area. High demand expected in <span className="font-bold text-slate-700 dark:text-slate-300">Hitech City</span>.
            </p>

            <div className="w-full max-w-sm group">
                <Button
                    className="w-full h-14 text-lg bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl shadow-xl shadow-emerald-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
                    onClick={onGoOnline}
                >
                    <Power size={20} className="group-hover:text-emerald-200 transition-colors" />
                    GO ONLINE
                </Button>
            </div>
        </div>
    );
};
