import React from 'react';

export const LiveTrackingPanel: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded shadow border border-gray-100">
            <h3 className="font-bold mb-2">Live Tracking</h3>
            <p className="text-sm text-gray-600">Driver is arriving in 5 mins</p>
        </div>
    );
};
