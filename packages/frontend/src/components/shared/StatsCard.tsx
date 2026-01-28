import React from 'react';
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon?: LucideIcon;
    trend?: {
        value: string;
        isPositive: boolean;
    };
    iconColor?: string; // e.g., 'text-blue-600'
    iconBg?: string; // e.g., 'bg-blue-50'
    className?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    icon: Icon,
    trend,
    iconColor = 'text-blue-600',
    iconBg = 'bg-blue-50',
    className = ''
}) => {
    return (
        <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 ${className}`}>
            <div className="flex items-start justify-between mb-4">
                {Icon && (
                    <div className={`p-3 rounded-xl ${iconBg} ${iconColor}`}>
                        <Icon size={24} />
                    </div>
                )}
                {trend && (
                    <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full
                        ${trend.isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}
                    `}>
                        {trend.isPositive ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                        {trend.value}
                    </span>
                )}
            </div>
            <h3 className="text-slate-500 font-medium text-sm">{title}</h3>
            <p className="text-3xl font-black text-slate-900 mt-1">{value}</p>
        </div>
    );
};
