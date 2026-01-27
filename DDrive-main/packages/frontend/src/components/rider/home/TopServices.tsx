import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

// Static Data for Services
const SERVICES = [
    { id: 1, name: 'Instant Driver', labelLeft: 'Fast & Safe', labelRight: 'Starts ₹89', type: 'daily' },
    { id: 2, name: 'Hourly Driver', labelLeft: 'Flexible Packages', labelRight: 'From 2 hrs', type: 'hourly' },
    { id: 3, name: 'Outstation', labelLeft: 'Intercity Trips', labelRight: 'One-way / Round', type: 'outstation' },
    { id: 4, name: 'Night Driver', labelLeft: '24/7 Availability', labelRight: 'Safe Travel', type: 'night' }
];

interface TopServicesProps {
    onServiceSelect: (service: any) => void;
}

export const TopServices: React.FC<TopServicesProps> = ({ onServiceSelect }) => {
    return (
        <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Our Services</h2>
            <div className="grid grid-cols-4 gap-4">
                {SERVICES.map((service) => (
                    <button
                        key={service.id}
                        onClick={() => onServiceSelect(service)}
                        className="group flex flex-col justify-between h-28 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-blue-600 dark:hover:border-blue-500 hover:shadow-md transition-all text-left relative overflow-hidden"
                    >
                        <div className="w-full">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-sm font-black text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                    {service.name}
                                </h3>
                                <div className="w-6 h-6 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <FaArrowRight size={10} className="text-slate-400 dark:text-slate-500 group-hover:text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                                </div>
                            </div>
                        </div>

                        <div className="w-full flex items-center justify-between mt-auto">
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                                {service.labelLeft}
                            </span>
                            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                                {service.labelRight}
                            </span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
