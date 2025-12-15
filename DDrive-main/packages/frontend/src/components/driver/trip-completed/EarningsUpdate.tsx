import React from 'react';
import { Wallet } from 'lucide-react';

// Brand Colors
const COLORS = {
    deepBlue: '#1A3A86',
    deepBlueDark: '#11224E',
    tealGreen: '#20B59A',
    tealLight: 'rgba(32, 181, 154, 0.2)',
};

export const EarningsUpdate = ({ currentBalance, addedAmount, onClick }: { currentBalance: string, addedAmount: string, onClick?: () => void }) => {
    return (
        <div
            onClick={onClick}
            className={`w-full p-6 rounded-2xl shadow-lg text-white mb-6 transition-transform active:scale-[0.99] ${onClick ? 'cursor-pointer hover:shadow-xl' : ''}`}
            style={{ background: `linear-gradient(135deg, ${COLORS.deepBlue} 0%, ${COLORS.deepBlueDark} 100%)` }}
        >
            <div className="flex items-center justify-between mb-4 opacity-80">
                <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <Wallet size={14} /> Wallet Balance
                </span>
                <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full">Updated just now</span>
            </div>
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-3xl font-black">{currentBalance}</p>
                </div>
                <div className="text-right">
                    <p
                        className="font-bold text-sm px-3 py-1 rounded-lg flex items-center gap-1"
                        style={{ backgroundColor: COLORS.tealLight, color: COLORS.tealGreen }}
                    >
                        + {addedAmount} <span className="text-[10px] opacity-70 ml-1 text-white">TRIP</span>
                    </p>
                </div>
            </div>
        </div>
    );
};
