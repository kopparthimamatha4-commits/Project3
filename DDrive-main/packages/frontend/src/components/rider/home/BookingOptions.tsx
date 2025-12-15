
import React from 'react';
import { Car, Clock, Map, Calendar, GitCommitHorizontal, Palmtree } from 'lucide-react';

interface BookingOptionProps {
    onSelect?: (option: string) => void;
}

export const BookingOptions: React.FC<BookingOptionProps> = ({ onSelect }) => {
    const options = [
        { id: 'daily', label: 'Ride', icon: Car, color: 'text-slate-700 dark:text-slate-200', bg: 'bg-slate-100 dark:bg-slate-800' },
        { id: 'reserve', label: 'Reserve', icon: Calendar, color: 'text-slate-700 dark:text-slate-200', bg: 'bg-slate-100 dark:bg-slate-800' },
        { id: 'multistop', label: 'Multi-stop', icon: GitCommitHorizontal, color: 'text-slate-700 dark:text-slate-200', bg: 'bg-slate-100 dark:bg-slate-800' },
        { id: 'outstation', label: 'Outstation', icon: Map, color: 'text-slate-700 dark:text-slate-200', bg: 'bg-slate-100 dark:bg-slate-800' },
        { id: 'rentals', label: 'Rentals', icon: Clock, color: 'text-slate-700 dark:text-slate-200', bg: 'bg-slate-100 dark:bg-slate-800' },
        { id: 'tourist', label: 'Tourist', icon: Palmtree, color: 'text-slate-700 dark:text-slate-200', bg: 'bg-slate-100 dark:bg-slate-800' },
    ];

    return (
        <div className="w-full px-4 overflow-x-auto scrollbar-hide mb-2">
            <div className="flex justify-between items-start gap-2 min-w-max pb-2">
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        onClick={() => onSelect && onSelect(opt.id)}
                        className="flex flex-col items-center gap-1.5 group min-w-[72px]"
                    >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${opt.bg} group-hover:bg-[#2D4A53] group-hover:text-white dark:group-hover:bg-teal-600 transition-all duration-300 shadow-sm border border-slate-100 dark:border-slate-800 group-hover:border-[#2D4A53] dark:group-hover:border-teal-600`}>
                            <opt.icon size={22} className={`${opt.color} group-hover:text-white transition-colors duration-300 stroke-[2]`} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 group-hover:text-[#2D4A53] dark:group-hover:text-teal-400 tracking-tight">
                            {opt.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};
