
import React from 'react';

interface BookingOptionProps {
    onSelect?: (option: string) => void;
}

export const BookingOptions: React.FC<BookingOptionProps> = ({ onSelect }) => {
    const options = [
        { id: 'daily', label: 'Daily', image: '/rider-app-assets/normal-point-to-point.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'rentals', label: 'Rentals', image: '/rider-app-assets/rental.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'outstation', label: 'Outstation', image: '/rider-app-assets/outstation.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'tourist', label: 'Tourist', image: '/rider-app-assets/tourists.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'multistop', label: 'Multi-stop', image: '/rider-app-assets/multi-stop.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
        { id: 'parcel', label: 'Parcel', image: '/rider-app-assets/courier.png', bg: 'bg-[#F2F6F7] dark:bg-slate-800' },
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
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${opt.bg} group-hover:bg-[#2D4A53] dark:group-hover:bg-teal-600 transition-all duration-300 shadow-sm border border-slate-100 dark:border-slate-800 group-hover:border-[#2D4A53] dark:group-hover:border-teal-600 p-2`}>
                            <img
                                src={opt.image}
                                alt={opt.label}
                                className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                            />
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
