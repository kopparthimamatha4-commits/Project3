import React from 'react';
import { ArrowRight } from 'lucide-react';

interface QuickActionProps {
    onActionClick: (action: string) => void;
}

export const QuickActionCards: React.FC<QuickActionProps> = ({ onActionClick }) => {
    const actions = [
        {
            id: 'normal',
            label: 'Normal Ride',
            sub: 'Point-to-Point',
            image: '/rider-app-assets/normal-point-to-point.png',
        },
        {
            id: 'hourly',
            label: 'Hourly Rental',
            sub: 'Flexible Hours',
            image: '/rider-app-assets/Hourly.png',
        },
        {
            id: 'weekly',
            label: 'Weekly',
            sub: '7 Days',
            image: '/rider-app-assets/Weekly.png',
        },
        {
            id: 'monthly',
            label: 'Monthly',
            sub: 'Long Term',
            image: '/rider-app-assets/Monthly.png',
        },
    ];

    return (
        <section className="px-4 py-4 max-w-7xl mx-auto">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 tracking-tight">Select Service</h2>
            <div className="grid grid-cols-2 gap-4">
                {actions.map((action) => (
                    <button
                        key={action.id}
                        onClick={() => onActionClick(action.id)}
                        className="
                            relative w-full h-40
                            flex flex-row items-center
                            bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                            hover:border-[#2D4A53] dark:hover:border-teal-500 hover:shadow-lg
                            transition-all duration-300 ease-in-out group 
                            overflow-hidden text-left
                        "
                    >
                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#F0F4F5] dark:bg-slate-800 rounded-bl-full opacity-50 -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>

                        {/* Content */}
                        <div className="relative z-10 flex-1 p-6">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg sm:text-xl mb-1 group-hover:text-[#2D4A53] dark:group-hover:text-teal-400 transition-colors line-clamp-1">
                                {action.label}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-4 uppercase tracking-wider">
                                {action.sub}
                            </p>

                            <div className="flex items-center gap-2 text-sm font-bold text-[#2D4A53] dark:text-teal-400 group-hover:gap-3 transition-all">
                                Book Now <ArrowRight size={16} />
                            </div>
                        </div>

                        {/* Image Illustration */}
                        <div className="relative w-1/3 h-full flex items-center justify-center p-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={action.image}
                                alt={action.label}
                                className="w-full h-full object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
};
