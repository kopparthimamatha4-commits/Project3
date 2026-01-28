import React from 'react';
import { MapPin, Briefcase, ChevronRight, Search } from 'lucide-react';
import { LuMapPinHouse } from 'react-icons/lu';

interface LocationBannerProps {
    currentLocation?: string;
    onLocationClick?: () => void;
}

export const LocationBanner: React.FC<LocationBannerProps> = ({
    currentLocation = "Locating...",
    onLocationClick
}) => {
    return (
        <section className="px-4 py-2 max-w-7xl mx-auto mb-2">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-md transition-all duration-300">

                {/* Search / Current Location Block */}
                <button
                    onClick={onLocationClick}
                    className="flex-1 p-3 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-slate-800"
                >
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-[#2D4A53] group-hover:text-white dark:group-hover:bg-blue-600 dark:group-hover:text-white transition-all rounded-full">
                        <Search size={16} strokeWidth={2.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-0.5">Where to?</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{currentLocation}</p>
                    </div>
                </button>

                {/* Quick Favorites Block */}
                <div className="flex sm:w-auto">
                    <button className="flex-1 sm:flex-none flex flex-col sm:flex-row items-center justify-center gap-2 p-3 min-w-[90px] hover:bg-slate-50 dark:hover:bg-slate-800 border-r border-slate-100 dark:border-slate-800 transition-colors">
                        <LuMapPinHouse size={18} className="text-slate-500 dark:text-slate-400" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Home</span>
                    </button>
                    <button className="flex-1 sm:flex-none flex flex-col sm:flex-row items-center justify-center gap-2 p-3 min-w-[90px] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                        <Briefcase size={18} className="text-slate-500 dark:text-slate-400" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Work</span>
                    </button>
                </div>
            </div>
        </section>
    );
};
