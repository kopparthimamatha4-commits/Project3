import React from 'react';

// Brand Colors
const COLORS = {
    deepBlue: '#1A3A86',
    tealGreen: '#20B59A',
    tealLight: 'rgba(32, 181, 154, 0.1)', // 10% opacity
};

interface EarningsRowProps {
    label: string;
    value: string;
}

const EarningsRow = ({ label, value }: EarningsRowProps) => (
    <div className="flex justify-between items-center text-sm">
        <span className="text-gray-500 font-medium">{label}</span>
        <span className="text-gray-900 font-semibold">{value}</span>
    </div>
);

interface EarningsSummaryProps {
    totalEarnings: string;
    baseFare: string;
    distanceCharge: string;
    timeCharge: string;
    tips?: string;
}

export const EarningsSummary = ({ totalEarnings, baseFare, distanceCharge, timeCharge, tips }: EarningsSummaryProps) => {
    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex justify-between items-end mb-6 pb-6 border-b border-gray-100">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Total Earnings</p>
                    <h2 className="text-3xl font-extrabold" style={{ color: COLORS.tealGreen }}>
                        {totalEarnings}
                    </h2>
                </div>
                <div className="text-right">
                    <p
                        className="text-xs font-bold px-3 py-1.5 rounded-full text-center"
                        style={{ backgroundColor: COLORS.tealLight, color: COLORS.tealGreen }}
                    >
                        Credited
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                <EarningsRow label="Base Fare" value={baseFare} />
                <EarningsRow label="Distance Earnings" value={distanceCharge} />
                <EarningsRow label="Time Earnings" value={timeCharge} />
                {tips && <EarningsRow label="Tips" value={tips} />}
            </div>
        </div>
    );
};
