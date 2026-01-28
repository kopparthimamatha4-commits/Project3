import React from 'react';

const COLORS = {
    deepBlue: '#1A3A86',
};

interface FareRowProps {
    label: string;
    value: string;
}

const FareRow = ({ label, value }: FareRowProps) => (
    <div className="flex justify-between items-center text-sm">
        <span className="text-gray-500 font-medium">{label}</span>
        <span className="text-gray-900 font-semibold">₹{value}</span>
    </div>
);

interface FareBreakdownProps {
    total: string;
    baseFare: string;
    distanceCharge: string;
    timeCharge: string;
    serviceFee: string;
}

export const FareBreakdown = ({ total, baseFare, distanceCharge, timeCharge, serviceFee }: FareBreakdownProps) => {
    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex justify-between items-end mb-6 pb-6 border-b border-gray-100">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Total Fare</p>
                    <h2 className="text-3xl font-extrabold" style={{ color: COLORS.deepBlue }}>
                        ₹{total}
                    </h2>
                </div>
                <div className="text-right">
                    <p className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full text-center">
                        Paid
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                <FareRow label="Base Fare" value={baseFare} />
                <FareRow label="Distance" value={distanceCharge} />
                <FareRow label="Time" value={timeCharge} />
                <FareRow label="Service Fee" value={serviceFee} />
            </div>
        </div>
    );
};
