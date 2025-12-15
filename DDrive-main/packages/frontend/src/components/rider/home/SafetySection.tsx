import React from 'react';
import { Shield, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/router';

export const SafetySection: React.FC = () => {
    const router = useRouter();

    return (
        <div className="px-4 pb-4">
            <button
                onClick={() => router.push('/rider/safety')}
                className="w-full bg-[#E3F2F1] dark:bg-teal-900/10 p-3 rounded-xl flex items-center justify-between border border-[#5AB4A7]/20 hover:bg-[#d0eae8] dark:hover:bg-teal-900/20 transition-colors group text-left"
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#5AB4A7] dark:bg-teal-600 rounded-full flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                        <Shield size={16} fill="currentColor" />
                    </div>
                    <div>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-white">Safety Toolkit</h3>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">Emergency assistance & share trip</p>
                    </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );
};
