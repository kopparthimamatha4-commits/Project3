
import React from 'react';

interface BookingOptionProps {
    onSelect?: (option: string) => void;
}

export const BookingOptions: React.FC<BookingOptionProps> = ({ onSelect }) => {
    const options = [
        { id: 'normal', label: 'Ride', image: '/rider-app-assets/normal-point-to-point.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'reserve', label: 'Reserve', image: '/rider-app-assets/Weekly.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'multistop', label: 'Multi-stop', image: '/rider-app-assets/multi-stop.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'outstation', label: 'Outstation', image: '/rider-app-assets/outstation.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'tourist', label: 'Tourist', image: '/rider-app-assets/tourists.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
    ];

    return (
        <div className="w-full px-4 mb-6">
            <div className="grid grid-cols-5 gap-4 w-full">
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        onClick={() => onSelect && onSelect(opt.id)}
                        className="flex flex-col items-center gap-3 group w-full"
                    >
                        <div className={`w-full aspect-square rounded-2xl flex items-center justify-center ${opt.bg} group-hover:bg-[#2D4A53] dark:group-hover:bg-teal-600 transition-all duration-300 shadow-sm border border-slate-100 dark:border-slate-800 group-hover:border-[#2D4A53] dark:group-hover:border-teal-600 p-4`}>
                            <img
                                src={opt.image}
                                alt={opt.label}
                                className="w-full h-full object-contain grayscale contrast-125 dark:invert dark:brightness-150 dark:contrast-150 transition-all duration-300"
                            />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-[#2D4A53] dark:group-hover:text-teal-400 tracking-tight text-center leading-tight">
                            {opt.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};
