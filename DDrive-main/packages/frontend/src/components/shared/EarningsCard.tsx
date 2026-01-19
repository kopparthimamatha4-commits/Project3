import React from 'react';
import { Button } from '@/components/ui/Button';

interface EarningsCardProps {
    title?: string;
    amount: number | string;
    trend?: string;
    actionLabel?: string;
    onAction?: () => void;
    className?: string;
}

export const EarningsCard: React.FC<EarningsCardProps> = ({
    title = "Total Balance",
    amount,
    trend,
    actionLabel,
    onAction,
    className = ''
}) => {
    return (
        <div className={`bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl shadow-lg shadow-slate-900/10 text-white ${className}`}>
            <h3 className="text-slate-400 font-medium text-sm mb-1">{title}</h3>
            <div className="flex items-end gap-3 mb-6">
                <span className="text-4xl font-black">{typeof amount === 'number' ? `₹${amount}` : amount}</span>
                {trend && (
                    <span className="text-emerald-400 text-sm font-bold mb-1.5 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        {trend}
                    </span>
                )}
            </div>
            {actionLabel && onAction && (
                <Button
                    onClick={onAction}
                    className="w-full bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-sm"
                >
                    {actionLabel}
                </Button>
            )}
        </div>
    );
};
