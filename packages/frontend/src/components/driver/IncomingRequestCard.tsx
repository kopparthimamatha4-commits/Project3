import React from 'react';

export const IncomingRequestCard: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded shadow border border-gray-100">
            <h3 className="font-bold mb-2">New Request</h3>
            <p className="text-sm text-gray-600">Pickup: 123 Main St</p>
            <div className="mt-4 flex gap-2">
                <button className="bg-green-600 text-white px-4 py-2 rounded">Accept</button>
                <button className="bg-red-600 text-white px-4 py-2 rounded">Decline</button>
            </div>
        </div>
    );
};
