import React from 'react';
import { Wallet, TrendingUp } from 'lucide-react';

const COLORS = {
    deepBlue: '#1A3A86',
    deepBlueDark: '#11224E',
    tealGreen: '#20B59A',
    tealLight: 'rgba(32, 181, 154, 0.2)',
};

interface EarningsHeaderProps {
    todayTotal: string;
    target: string;
}

export const EarningsHeader = ({ todayTotal, target }: EarningsHeaderProps) => {
    return (
        <div
            className="w-full p-6 rounded-2xl shadow-lg text-white mb-6"
            style={{ background: `linear-gradient(135deg, ${COLORS.deepBlue} 0%, ${COLORS.deepBlueDark} 100%)` }}
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-sm font-medium opacity-80 uppercase tracking-wide">Today's Earnings</p>
                    <h1 className="text-4xl font-bold mt-1">{todayTotal}</h1>
                </div>
                <div className="p-3 bg-white/10 rounded-full">
                    <Wallet className="text-white" size={24} />
                </div>
            </div>

            <div className="flex items-center gap-2 text-sm bg-white/10 p-3 rounded-xl border border-white/5">
                <TrendingUp size={16} style={{ color: COLORS.tealGreen }} />
                <span>
                    <span className="font-bold" style={{ color: COLORS.tealGreen }}>+12%</span> vs yesterday
                </span>
                <span className="ml-auto opacity-60">Target: {target}</span>
            </div>
        </div>
    );
};
