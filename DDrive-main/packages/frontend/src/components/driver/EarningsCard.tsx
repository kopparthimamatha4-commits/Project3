import React from 'react';

export const EarningsCard: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded shadow border border-gray-100">
            <h3 className="font-bold mb-2">Today's Earnings</h3>
            <p className="text-2xl font-bold text-green-600">$120.50</p>
        </div>
    );
};
