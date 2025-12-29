import React from 'react';
import { ShineButton } from '@/components/ui/ShineButton';
import { Check, MapPin, Clock } from 'lucide-react';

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
    vehicleModel?: string; // Add this too as it is used in the component
}

interface TripCompletedScreenProps {
    driver: Driver;
    price: number;
    onProceedToPay: () => void;
}

export const TripCompletedScreen: React.FC<TripCompletedScreenProps> = ({ driver, price, onProceedToPay }) => {
    return (
        <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950 animate-in slide-in-from-bottom duration-500 font-sans transition-colors duration-300">
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                {/* Success Animation */}
                <div className="w-24 h-24 bg-[#5AB4A7]/10 dark:bg-teal-500/10 rounded-full flex items-center justify-center mb-6 animate-in zoom-in-50 duration-700 ease-spring">
                    <div className="w-16 h-16 bg-[#20B59A] dark:bg-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-emerald-900/50 animate-in zoom-in duration-500 delay-150">
                        <Check size={32} className="text-white stroke-[3] animate-in fade-in duration-700 delay-300" />
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Trip Completed</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8">You've arrived at your destination</p>

                {/* Receipt Card */}
                <div className="w-full bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 mb-8 max-w-sm">
                    <div className="flex items-center gap-4 mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                        <div className="w-14 h-14 rounded-full overflow-hidden">
                            {/* @ts-ignore */}
                            <img src={driver.image || "/rider-app-assets/standard-driver.png"} alt={driver.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-left">
                            <h3 className="font-bold text-slate-900 dark:text-white">{driver.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{driver.vehicleModel}</p>
                        </div>
                        <div className="ml-auto text-right">
                            <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">Total</p>
                            <p className="text-xl font-black text-slate-900 dark:text-white">₹{price}</p>
                        </div>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                            <Clock size={16} />
                            <span>45:12</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                            <MapPin size={16} />
                            <span>12.4 km</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <ShineButton
                    text="Proceed to Payment"
                    onClick={onProceedToPay}
                    className="w-full rounded-xl py-4 shadow-lg shadow-emerald-900/10"
                />
            </div>
        </div>
    );
};
