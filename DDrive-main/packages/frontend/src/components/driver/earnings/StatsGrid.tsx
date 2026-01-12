import React from 'react';
import { Car, Clock, Award, Gift } from 'lucide-react';

const COLORS = {
    deepBlue: '#1A3A86',
    tealGreen: '#20B59A',
};

const StatCard = ({ icon: Icon, label, value, subValue }: { icon: any, label: string, value: string, subValue?: string }) => (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
        <div className="flex justify-between items-start">
            <div className="p-2 bg-slate-50 rounded-lg">
                <Icon size={20} className="text-slate-500" />
            </div>
            {subValue && (
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{subValue}</span>
            )}
        </div>
        <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{label}</p>
            <p className="text-xl font-bold text-slate-900">{value}</p>
        </div>
    </div>
);

export const StatsGrid = () => {
    return (
        <div className="grid grid-cols-2 gap-4 mb-6">
            <StatCard icon={Car} label="Trips" value="12" subValue="+2" />
            <StatCard icon={Clock} label="Online" value="6h 45m" />
            <StatCard icon={Award} label="Tips" value="₹250" />
            <StatCard icon={Gift} label="Bonuses" value="₹100" />
        </div>
    );
};
